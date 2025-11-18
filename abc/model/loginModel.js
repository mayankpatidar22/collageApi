const mongoose = require("mongoose");

const loginSchema = new mongoose.Schema({
    loginId : String,
    password : String
})

module.exports = mongoose.model("login", loginSchema)