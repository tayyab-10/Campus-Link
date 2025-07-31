const Notification = require('../Model/NotificationModel');

// Send notification to multiple users
async function sendNotificationToUsers({ userIds, type, title, message, data, societyId }) {
  if (!Array.isArray(userIds)) userIds = [userIds];
  const notifications = userIds.map(userId => ({ userId, societyId, type, title, message, data }));
  await Notification.insertMany(notifications);
}

// Get notifications for a user
async function getUserNotifications(userId) {
  return Notification.find({ userId }).sort({ createdAt: -1 });
}

// Mark notification as read
async function markNotificationAsRead(notificationId) {
  return Notification.findByIdAndUpdate(notificationId, { isRead: true }, { new: true });
}

module.exports = {
  sendNotificationToUsers,
  getUserNotifications,
  markNotificationAsRead,
};
