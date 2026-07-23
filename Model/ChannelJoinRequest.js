// models/JoinRequest.js
const mongoose = require("mongoose");

const joinRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  channel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Channel",
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  RequestedAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("JoinRequest", joinRequestSchema);
