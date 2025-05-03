const express = require('express');
const {  verifyMFA } = require('../Controllers/MFAController');
const { isAuthenticatedUser } = require('../Middleware/auth'); // your existing auth middleware

const router = express.Router();


router.post('/verify-OTP', isAuthenticatedUser, verifyMFA);

module.exports = router;
