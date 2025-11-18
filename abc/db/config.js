const { config } = require("dotenv")
const mongoose = require("mongoose")
require("dotenv").config()  


// connect mongo
module.exports = mongoose.connect(process.env.url).then(() => console.log("connect")).catch((err) => console.log(err))
