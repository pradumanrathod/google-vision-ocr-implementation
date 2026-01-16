const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

const Card = require('../models/Card');
const vCardsJS = require('vcards-js');
const { recognizeImage } = require('../utils/ocr');
const { preprocessImage } = require('../utils/preprocess');


/* -------------------- MULTER SETUP -------------------- */

// Use memory storage for serverless environment
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowed = ['.png', '.jpg', '.jpeg'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (!allowed.includes(ext)) {
    return cb(new Error('Only image files are allowed'));
  }
  cb(null, true);
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter,
});

/* -------------------- ROUTES -------------------- */

router.get('/test', (req, res) => {
  res.json({ message: 'API working' });
});

/* -------------------- OCR UPLOAD -------------------- */
const os = require('os');
const fsPromises = require('fs').promises;

router.post('/upload', upload.single('image'), async (req, res) => {
  let tempFilePath = null;
  let processedPath = null;
  
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image uploaded' });
    }

    // Write buffer to temp file
    const tempDir = os.tmpdir();
    const ext = path.extname(req.file.originalname).toLowerCase();
    const tempFileName = `${uuidv4()}${ext}`;
    tempFilePath = path.join(tempDir, tempFileName);
    
    await fsPromises.writeFile(tempFilePath, req.file.buffer);

    // OCR
    // Ensure preprocessImage returns a valid path we can use
   processedPath = await preprocessImage(tempFilePath);
   const rawText = await recognizeImage(processedPath);



    // Normalize lines
    const lines = rawText
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(Boolean);

    /* ---------- REGEX EXTRACTION ---------- */

    const emailRegex = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
    const phoneRegex = /(\+?\d[\d\s().\-]{6,}\d)/g;
    const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)/i;

    const email = rawText.match(emailRegex)?.[0] || null;

    let phone = null;
    const phoneMatches = rawText.match(phoneRegex) || [];
    for (const p of phoneMatches) {
      const digits = p.replace(/\D/g, '');
      if (digits.length >= 7 && digits.length <= 15) {
        phone = p;
        break;
      }
    }

    let website = rawText.match(urlRegex)?.[0] || null;
    if (website && website.startsWith('www.')) {
      website = `http://${website}`;
    }

    /* ---------- SMART NAME + COMPANY PARSING ---------- */

    const isMostlyLetters = (s) => /^[A-Za-z\s.&]{3,}$/.test(s);
    const wordCount = (s) => s.trim().split(/\s+/).length;

    // Company detection
    let company = null;
    let maxLen = 0;

    for (const line of lines) {
      if (!isMostlyLetters(line)) continue;

      if (line === line.toUpperCase() && wordCount(line) <= 5) {
        company = line;
        break;
      }

      if (line.length > maxLen) {
        maxLen = line.length;
        company = line;
      }
    }

    // Name detection
    let name = null;
    for (const line of lines) {
      if (!isMostlyLetters(line)) continue;
      if (line === company) continue;
      if (wordCount(line) >= 2 && wordCount(line) <= 4) {
        name = line;
        break;
      }
    }

    // Try to detect designation / job title from the line below the name
    let designation = null;
    if (name) {
      const nameIndex = lines.findIndex(l => l === name);
      const candidate = lines[nameIndex + 1];
      if (candidate && isMostlyLetters(candidate) && candidate !== company && wordCount(candidate) <= 6) {
        designation = candidate;
      }
    }

    const parsedData = {
      name: name || null,
      company: company || null,
      designation: designation || null,
      email,
      phone,
      website,
    }; 

    res.json({ rawText, parsedData });
  } catch (err) {
    console.error('OCR error:', err);
    res.status(500).json({ message: 'Failed to process image' });
  } finally {
    // Clean up temp files
    try {
      if (tempFilePath) await fsPromises.unlink(tempFilePath).catch(() => {});
      // If preprocessImage creates a new file (e.g. _processed), we should try to clean it too
      // However, we need to know what preprocessImage returns. 
      // Based on previous read, it appends _processed. 
      // If processedPath is different from tempFilePath, delete it too.
      if (processedPath && processedPath !== tempFilePath) {
         await fsPromises.unlink(processedPath).catch(() => {});
      }
    } catch (cleanupErr) {
      console.error('Cleanup error:', cleanupErr);
    }
  }
});

/* -------------------- SAVE CARD -------------------- */

router.post('/', async (req, res) => {
  try {
    const card = new Card(req.body);
    await card.save();
    res.status(201).json(card);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* -------------------- GET CARD -------------------- */

router.get('/:id', async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ message: 'Not found' });
    res.json(card);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// vCard export
router.get('/:id/vcf', async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).send('Not found');

    const vCard = vCardsJS();
    vCard.firstName = card.name || '';
    vCard.organization = card.company || '';
    vCard.title = card.designation || '';
    vCard.workPhone = card.phone || '';
    vCard.email = card.email || '';
    vCard.url = card.website || '';

    res.setHeader('Content-Type', 'text/vcard');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${(card.name || 'contact').replace(/\"/g, '')}.vcf"`
    );

    res.send(vCard.getFormattedString());
  } catch (err) {
    console.error('vCard export error:', err);
    res.status(500).send('Failed to generate vCard');
  }
});

/* -------------------- UPDATE CARD -------------------- */

router.put('/:id', async (req, res) => {
  try {
    const updates = { ...(req.body || {}) };
    // Prevent attempts to change _id via payload
    if (updates._id) delete updates._id;

    const updated = await Card.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (err) {
    console.error('Update error:', err);
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
