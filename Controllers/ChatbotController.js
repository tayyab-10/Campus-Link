const openai = require("../utiles/openaiClient");

// Controller function to handle chatbot queries
exports.chatbotResponse = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // System prompt: gives context to GPT-4
    const prompt = `You are an AI assistant for Campus Link. Answer based on the user's question: "${message}"`;

    // Call GPT-4 API
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "system", content: prompt }],
      temperature: 0.5,
      max_tokens: 200,
    });

    const chatbotReply = response.choices[0].message.content.trim();

    res.status(200).json({ reply: chatbotReply });

  } catch (error) {
    console.error("Error in chatbot controller:", error);
    next(error); // Pass to error-handling middleware
  }
};