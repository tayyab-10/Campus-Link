const mongoose = require('mongoose');

const reactionSchema = new mongoose.Schema({
  messageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  emoji: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Compound index to ensure one reaction per user per message
reactionSchema.index({ messageId: 1, userId: 1 }, { unique: true });

module.exports = mongoose.model('Reaction', reactionSchema);