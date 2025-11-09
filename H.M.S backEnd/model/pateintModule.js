const mongoose = require("mongoose");

// Define schema for patients
const patientSchema = new mongoose.Schema({
    firstname: { type: String, require: true }, // First name of the patient
    lastname: { type: String, require: true }, // Last name of the patient
    phn: { type: String, require: true }, // Patient health number
    gender: { type: String, require: true }, // Gender of the patient
    mob: { type: Number, require: true }, // Mobile number of the patient
    email: { type: String, require: true }, // Email address of the patient
    address: { type: String, require: true }, // Address of the patient
    doa: { type: String, require: true }, // Date of admission of the patient
    age: { type: String, require: true }, // Age of the patient
    bloodgroop: { type: String, require: true }, // Blood group of the patient
    maritialstatus: { type: String, require: true }, // Maritial status of the patient
    disease: { type: String, require: true }, // Disease of the patient
    password: { type: String, require: true }, // Password for the patient's account
    roomno: { type: String, require: true }, // Room number of the patient
    bedno: { type: String, require: true }, // Bed number of the patient
    patientStatus: { type: String, default: "Checked-in" }, // Status of the patient
    paymentstatus: { type: String, default: "Pending" }, // Payment status of the patient
    token: { type: String, require: true }, // Token for authentication and authorization
    date: { type: Date, default: Date.now } // Date of creation of the patient record
});

// Method to update payment status of the patient
patientSchema.methods.updatePaymentStatus = async function(newStatus) {
    try {
        this.paymentstatus = newStatus;
        await this.save();
        return this;
    } catch (error) {
        throw new Error(error.message);
    }
};

// Creating mongoose model for patients
const patient = mongoose.model("Patient", patientSchema);

module.exports = patient;
