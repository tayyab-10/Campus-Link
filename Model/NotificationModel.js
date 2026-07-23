const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  societyId: { type: mongoose.Schema.Types.ObjectId, ref: 'SocietyModel', required: false },
  type: { type: String, enum: ['event', 'message','comment','like','follow','unfollow','task','task-complete','registration','event-feedback','share','channel_join','message_reaction'], required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  data: { type: Object }, // Extra data (eventId, messageId, etc)
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Notification', notificationSchema);
