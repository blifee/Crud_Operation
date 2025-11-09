const express = require("express");
const router = express.Router();
const patientController = require("../controller/patientcontroller");

// Route for admitting a new patient
router.post('/pateintadmit', patientController.patientadmit);

// Route for getting all admitted patients
router.get('/pateintadmits', patientController.getAllPateint);

// Route for getting a patient by ID
router.get('/pateint/:id', patientController.getPatientById);

// Route for updating a patient by ID
router.put('/pateint/:id', patientController.updatePatient);

module.exports = router;
