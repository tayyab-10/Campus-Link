const express = require("express");
const router = express.Router();
const { chatbotResponse } = require("../Controllers/ChatbotController");

// POST route for chatbot interaction
router.post("/chatbot", chatbotResponse);

module.exports = router;
