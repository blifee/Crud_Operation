const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

// Importing routes
// const docroutes = require("./routes/doctor");

// const sendMail = require('./controller/SendMailer'); // Controller file sendMail

const app = express();
const Port = 8000;

mongoose.connect("mongodb+srv://Jobportal:Jobportal@cluster0.ders2g9.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 10000
}).then(() => {
    console.log("DB Connected");
}).catch((err) => {
    console.log(err.message);
});

// Middleware
app.use(express.json());
app.use(bodyParser.json());
app.use(cors());

// Route for sending mail
// app.post("/mail", sendMail);

// Using routes
// app.use("/", docroutes);

// Starting the server
app.listen(Port, () => {
    console.log(`Server Started on ${Port}`);
});
