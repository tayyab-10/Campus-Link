const express = require('express');
const router = express.Router();
const {createForm, getFormById, getAllForms, updateFormById, deleteFormById, getFormBySocietyId } = require('../Controllers/FormController');
const { isAuthenticatedUser } = require('../Middleware/auth');



router.post('/createform', isAuthenticatedUser("admin"),createForm);

router.put('/update-Society-form/:id', isAuthenticatedUser("admin"),updateFormById);

router.delete('/delete-Society-form/:id', isAuthenticatedUser("admin"),deleteFormById);

router.get('/forms/:id', isAuthenticatedUser("admin"),getFormById);

router.get('/get-form-by-SocietyId/:id', isAuthenticatedUser("admin"),getFormBySocietyId);

router.get('/forms', isAuthenticatedUser("admin"),getAllForms);


module.exports = router;
