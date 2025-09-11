const vision = require('@google-cloud/vision');
const path=require("path")
// Initialize client with service account key
const client = new vision.ImageAnnotatorClient({
   keyFilename: path.join(__dirname, "../google-credentials.json"),
});

exports.extractTextFromImage = async (imageUrl) => {
  try {
    const [result] = await client.textDetection(imageUrl);
    const detections = result.textAnnotations;
    const fullText = detections[0]?.description || "";    
    return fullText;
  } catch (error) {
    console.error("OCR Error:", error);
    return "";
  }
};

