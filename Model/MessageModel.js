const mongoose = require("mongoose");

const attachmentSchema = new mongoose.Schema({
  public_id: {
    type: String,
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
});

const messageSchema = new mongoose.Schema(
  {
    channelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Channel", // Reference to the Society model
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      // required: true,
    },
    attachments: {
      type: [attachmentSchema],
      default: [],
    },
      reactions: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Reaction'
    }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);
