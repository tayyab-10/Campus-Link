const express = require('express');
const router = express.Router();
const {createForm, getFormById, getAllForms } = require('../Controllers/FormController');



router.post('/createform', createForm);

router.get('/forms/:id', getFormById);
router.get('/forms', getAllForms);


module.exports = router;
