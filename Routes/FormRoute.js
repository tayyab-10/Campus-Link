const express = require('express');
const router = express.Router();
const {createForm, getFormById, getAllForms } = require('../Controllers/FormController');
const { isAuthenticatedUser } = require('../Middleware/auth');



router.post('/createform', isAuthenticatedUser,createForm);

router.get('/forms/:id', isAuthenticatedUser,getFormById);
router.get('/forms', isAuthenticatedUser,getAllForms);


module.exports = router;
