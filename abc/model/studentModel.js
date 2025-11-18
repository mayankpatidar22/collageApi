const mongoose = require("mongoose")

const studentSchema = new mongoose.Schema({
    firstname : String,
    lastname : String,
    loginId: String,
    collegeId: String,
    moblieno: Number
})

module.exports = mongoose.model("student", studentSchema)