const express = require('express');
const { enableMFA, verifyMFA } = require('../Controllers/MFAController');
const { isAuthenticatedUser } = require('../Middleware/auth'); // your existing auth middleware

const router = express.Router();

router.post('/enable-mfa',  enableMFA);
router.post('/verify-OTP',  verifyMFA);

module.exports = router;
