const express = require('express');
const router = express.Router();
const {createForm, getFormById, getAllForms } = require('../Controllers/FormController');
const { isAuthenticatedUser } = require('../Middleware/auth');
const { saveUserResponse, fetchUserResponse } = require('../Controllers/FormResponsesController');



router.post('/saveUserResponse/:formId/:userId', isAuthenticatedUser("admin"),saveUserResponse);
router.get('/getUserResponse', isAuthenticatedUser("admin"),fetchUserResponse);


module.exports = router;
