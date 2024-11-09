const express = require('express');
const router = express.Router();
const { isAuthenticatedUser } = require('../Middleware/auth');
const { saveUserResponse, fetchUserResponse } = require('../Controllers/FormResponsesController');



router.post('/forms/:formId/userResponse', isAuthenticatedUser("admin"),saveUserResponse);
router.get('/getUserResponse', isAuthenticatedUser("admin"),fetchUserResponse);


module.exports = router;
