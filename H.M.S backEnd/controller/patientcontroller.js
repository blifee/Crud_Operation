const patient = require("../model/pateintModule");
const {v4: uuid} = require("uuid");

// Controller function to admit a new patient
exports.patientadmit = async (req, res) => {
    try{
        const 
        {
            firstname,
            lastname,
            phn,
            mob,
            email,
            address,
            doa,
            age,
            bloodgroop,
            maritialstatus,
            disease,
            password,
            bedno,
            roomno,
            patientStatus,
            token=uuid(),} = req.body;

        const newUser = new patient(
            {
            firstname,
            lastname,
            phn,
            mob,
            email,
            address,
            doa,
            age,
            bloodgroop,
            maritialstatus,
            disease,
            password,
            bedno,
            roomno,
            patientStatus,
            token});
        await newUser.save();
        res.status(201).json({message:"Patient Registration Succefull Mr./ Miss./ Mrs. " + firstname, token});
    }catch(error){
        res.status(500).json({error:"Internal Server Error"});
    }
}

// Controller function to get all patients
exports.getAllPateint = async (req, res) => {
    try {
         
        const user = await patient.find(req.body);
        res.status(201).json(user);
         
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// Controller function to get a patient by ID
exports.getPatientById = async (req, res) => {
    try {
      const user = await patient.findById(req.params.id);
      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
}

// Controller function to update a patient by ID
exports.updatePatient = async (req, res) => {
    try {
        const user = await patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
}