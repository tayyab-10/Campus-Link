const express = require('express');
const {  verifyMFA } = require('../Controllers/MFAController');


const router = express.Router();


router.post('/verify-OTP', verifyMFA);

module.exports = router;
