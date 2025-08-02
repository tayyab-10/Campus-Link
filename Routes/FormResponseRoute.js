const express = require('express');
const router = express.Router();
const { isAuthenticatedUser } = require('../Middleware/auth');
const { saveUserResponse, fetchUserResponse, fetchAllUsersResponses, processUserResponse, GetallUserResponses } = require('../Controllers/FormResponsesController');



router.post('/userResponse/:formId', isAuthenticatedUser("admin"),saveUserResponse);
router.get('/getUserResponses/:userId', isAuthenticatedUser("user"),fetchUserResponse);
router.post('/getAllResponses/:formId', isAuthenticatedUser("admin"),fetchAllUsersResponses);
router.get('/getAllUserResponses', isAuthenticatedUser("admin"),GetallUserResponses);
router.put('/processUserResponse/:userId/:formId', isAuthenticatedUser("admin"),processUserResponse);


module.exports = router;
