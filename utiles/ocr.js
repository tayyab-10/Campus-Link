const vision = require('@google-cloud/vision');

// Parse JSON from environment variable
const credentials = JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON);

// Initialize client with credentials from env
const client = new vision.ImageAnnotatorClient({
  credentials: {
    client_email: credentials.client_email,
    private_key: credentials.private_key,
  },
  projectId: credentials.project_id,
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
