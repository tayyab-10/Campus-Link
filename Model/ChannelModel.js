const mongoose = require("mongoose");

const channelSchema = new mongoose.Schema(
  {
    societyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society", // Reference to the Society model
      required: true,
    },
    channelName: {
      type: String,
      required: true,
      maxLength: [25, "Name cannot exceed 25 characters"],
      minLength: [4, "Name should have more than 4 characters"],
    },
   channelType: {
  type: String,
  enum: [
    "general",
    "announcements",
    "events",
    "random",
    "meeting-updates",
    "project-discussions",
    "study-group",
    "technical-support",
    "ideas-brainstorming",
    "resources-materials",
    "interview-prep",
    "workshop-sessions",
    "social-events",
    "volunteer-opportunities",
    "career-opportunities",
    "feedback-suggestions",
    "important-links",
    "emergency-alerts",
    "welcome-introductions"
  ],
  default: "general",
},
    dateOfCreation: {
      type: Date,
      default: Date.now,
    },
    description: {
      type: String,
      maxLength: [200, "Description cannot exceed 200 characters"],
    },
    isPrivate: {
      type: Boolean,
      default: false,
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Reference to the User model
      },
    ],
  },
  { timestamps: true }
);

const Channel = mongoose.model("Channel", channelSchema);
module.exports = Channel;
