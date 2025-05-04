// routes/logRoutes.js
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { isAuthenticatedUser, authorizeRoles } = require('../Middleware/auth');

// Get security logs
router.route('/security-logs')
  .get(isAuthenticatedUser, authorizeRoles('admin'), (req, res) => {
    try {
      const logPath = path.join(__dirname, '../logs/security.log');
      const logs = fs.readFileSync(logPath, 'utf-8')
        .split('\n')
        .filter(line => line.trim())
        .map(line => {
          const [timestamp, user, message] = line.match(/\[(.*?)\] (.*?): (.*)/).slice(1);
          return {
            timestamp: new Date(timestamp).getTime(),
            user: user === 'Guest' ? null : user,
            message,
            severity: message.includes('failed') ? 'high' : 
                     message.includes('attempt') ? 'medium' : 'low'
          };
        })
        .reverse(); // Show latest first

      res.status(200).json({
        success: true,
        logs
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error reading security logs'
      });
    }
  });

module.exports = router;