const Tesseract = require('tesseract.js');

async function recognizeImage(filePath) {
  try {
    const result = await Tesseract.recognize(
      filePath,
      'eng',
      {
        logger: () => {}, // silence logs
      }
    );

    return result.data.text;
  } catch (error) {
    console.error('OCR Error:', error);
    throw new Error('Failed to process image');
  }
}

module.exports = { recognizeImage };
