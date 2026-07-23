const genAI = require("../utiles/openaiClient"); // now your Gemini client

// Controller function to handle chatbot queries
exports.chatbotResponse = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // System prompt for context
    const prompt = `You are an AI assistant for Campus Link. Answer based on the user's question: "${message}"`;

    // Get Gemini model
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    // Generate response
    const result = await model.generateContent(prompt);

    const chatbotReply = result.response.text().trim();

    res.status(200).json({ reply: chatbotReply });

  } catch (error) {
    console.error("Error in chatbot controller:", error);
    const msg = error?.message || "Chatbot unavailable";
    // Quota / model / API key issues should not surface as opaque 500s
    const status = /429|quota|rate limit/i.test(msg) ? 503
      : /404|not found|API key/i.test(msg) ? 502
      : 500;
    return res.status(status).json({
      error: "Chatbot temporarily unavailable",
      message: msg,
    });
  }
};
