const express = require('express');
const fs = require('fs');
const path = require('path');
const { isAuthenticatedUser, authorizeRoles } = require('../Middleware/auth');

const router = express.Router();

router.get('/logs', isAuthenticatedUser, authorizeRoles('admin'), (req, res) => {
  const logPath = path.join(__dirname, '../logs/security.log');
  try {
    const data = fs.readFileSync(logPath, 'utf-8');
    res.send(data);
  } catch (error) {
    res.status(500).json({ message: 'Error reading security logs', error });
  }
});

module.exports = router;
