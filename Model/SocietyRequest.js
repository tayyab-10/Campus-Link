const mongoose = require("mongoose");

const societyRequestSchema = new mongoose.Schema({
  universityName: {
    type: String,
    required: [true, "University name is required"],
    trim: true,
  },
  societyName: {
    type: String,
    required: [true, "Society name is required"],
    trim: true,
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    enum: [
      "Tech",
      "Sports",
      "Cultural",
      "Social Welfare",
      "Media",
      "Art",
      "Debates",
      "Entrepreneurship",
      "Gaming",
      "Music",
      "Literature",
    ],
  },
  description: {
    type: String,
    required: [true, "Description is required"],
    trim: true,
  },
  contactEmail: {
    type: String,
    required: [true, "Contact email is required"],
    trim: true,
    validate: {
      validator: function (email) {
        return /^\S+@\S+\.\S+$/.test(email);
      },
      message: "Please provide a valid email address",
    },
  },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("SocietyRequest", societyRequestSchema);
