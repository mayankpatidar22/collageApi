const mongoose = require("mongoose");

//  schema find data type
const userSchema = new mongoose.Schema({
    firstname: String,
    lastname: String,
    loginId:  String,
    password: Number
})
//  model node to mongo connect using schema
module.exports = mongoose.model("user", userSchema)

