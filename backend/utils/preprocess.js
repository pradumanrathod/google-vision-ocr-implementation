const sharp = require('sharp');
const path = require('path');

async function preprocessImage(inputPath) {
  const outputPath = inputPath.replace(/(\.\w+)$/, '_processed$1');

  await sharp(inputPath)
    .resize({ width: 1200, withoutEnlargement: true })
    .grayscale()
    .normalize()      // improves contrast
    .sharpen()        // sharpens text edges
    .toFile(outputPath);

  return outputPath;
}

module.exports = { preprocessImage };
