const Notification = require('../Model/NotificationModel');
const { getSocket } = require('../socket');

// Send notification to multiple users
async function sendNotificationToUsers({ userIds, type, title, message, data, societyId }) {
  if (!Array.isArray(userIds)) userIds = [userIds];
  const notifications = userIds.map(userId => ({ userId, societyId, type, title, message, data }));
  const savedNotifications = await Notification.insertMany(notifications);

  // Emit to each user
  const io = getSocket();
  userIds.forEach(userId => {
    io.to(userId.toString()).emit('newNotification', {
      notification: savedNotifications.find(n => n.userId.toString() === userId.toString()),
    });
  });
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
