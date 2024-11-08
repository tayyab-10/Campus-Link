const express = require('express');
const router = express.Router();
const { isAuthenticatedUser } = require('../Middleware/auth');
const { saveUserResponse, fetchUserResponse } = require('../Controllers/FormResponsesController');



router.post('/forms/:formId/userResponse', isAuthenticatedUser,saveUserResponse);
router.get('/getUserResponse', isAuthenticatedUser,fetchUserResponse);


module.exports = router;
