const express = require('express');
const { enableMFA, verifyMFA } = require('../Controllers/MFAController');
const { isAuthenticatedUser } = require('../Middleware/auth'); // your existing auth middleware

const router = express.Router();

router.post('/enable-mfa',isAuthenticatedUser,  enableMFA);
router.post('/verify-OTP', isAuthenticatedUser, verifyMFA);

module.exports = router;
