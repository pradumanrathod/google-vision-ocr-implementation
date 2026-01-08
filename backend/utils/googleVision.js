const vision = require('@google-cloud/vision');
const client = new vision.ImageAnnotatorClient();

async function googleVisionOCR(imagePath) {
  const [result] = await client.textDetection(imagePath);
  return result.fullTextAnnotation?.text || '';
}

module.exports = { googleVisionOCR };
