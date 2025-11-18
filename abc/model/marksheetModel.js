const mongoose = require('mongoose')

const marksheetSchema = new mongoose.Schema({
    studendname: String,
    rollnumber: String,
    physics: Number,
    chemistry: Number,
    maths: Number
})

module.exports = mongoose.model("marksheet", marksheetSchema)