const express = require("express")
const mongoose = require("mongoose")
const fs = require("fs");
const path = require("path");
require("./db/config.js")
const userRoute = require("./controller/userController.js")
const roleRoute = require("./controller/roleController.js")
const studentRoute = require("./controller/studentController.js")
const loginRoute = require("./controller/loginController.js")
const marksheetRoute = require("./controller/marksheetController.js")

const cors = require("cors");



const uploadPath = path.join(__dirname, "xyz");
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath);
}


const app = express();
app.use(cors());
app.use(express.json()) // parse the boby / middlewave

// home route
app.get("/", (req, resp) => {
    console.log("run server");
    resp.send("this is a run server")
})

app.use("/api", userRoute)
// find all data into data base

// role api
app.use("/api", roleRoute)

// student api
app.use("/api",studentRoute)

app.use("/api", loginRoute)

app.use("/api", marksheetRoute)



app.listen(8000);            