const express = require('express');
const router = express.Router();
const { getUserNotifications, markNotificationAsRead } = require('../Controllers/NotificationController');
const { isAuthenticatedUser } = require('../Middleware/auth');


// Get all notifications for the logged-in user
router.get('/', isAuthenticatedUser("user"), getUserNotifications);

// Mark a notification as read
router.patch('/:notificationId/read', isAuthenticatedUser("user"), markNotificationAsRead);

module.exports = router;
