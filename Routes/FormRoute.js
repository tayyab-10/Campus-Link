const express = require('express');
const router = express.Router();
const {createForm, getFormById, getAllForms } = require('../Controllers/FormController');
const { isAuthenticatedUser } = require('../Middleware/auth');



router.post('/createform', isAuthenticatedUser("admin"),createForm);

router.get('/forms/:id', isAuthenticatedUser("admin"),getFormById);
router.get('/forms', isAuthenticatedUser("admin"),getAllForms);


module.exports = router;
