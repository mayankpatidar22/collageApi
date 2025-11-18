const usermodel = require("../model/userModel.js")
const express = require("express")
// const upload = require("../middleware/uploader.js")


const route = express.Router();
// find all data into data base
route.get("/user", async (req, resp) => {
    let data = await usermodel.find()
    console.log(data)
    resp.send(data)
})
//find one data into data base
route.get("/user/:_id", async (req, resp) => {
    let data = await usermodel.find(req.params)
    resp.send(data) 
})

// add data into database 
route.post("/user", async (req, resp) => {
    try {
         console.log("FULL BODY:", req.body);
         const {firstname, lastname, loginId, password} = req.body
         console.log(" post route", {firstname, lastname, loginId, password });

        let data = new usermodel({firstname, lastname, loginId, password})
        await data.save()
        resp.send(data)
    } catch (err) {
        console.log("this is a server error", err);
        resp.status(500).send("this is a network / server problem")
    }
})
// delete data into database
route.delete("/user/:_id", async (req, resp) => {
    console.log("user delete", req.boby);
    let data = await usermodel.deleteOne(req.params);
    resp.send(data)
})
// update data into database 
route.put("/user/:_id", async (req, resp) => {
  try {
    const data = await usermodel.updateOne({ _id: req.params._id }, { $set: req.body });
    resp.send(data);
  } catch (err) {
    console.error("PUT /user error:", err);
    resp.status(500).send("Update failed");
  }
});


route.get("/user/search/:key", async (req, resp) => {
    // console.log("This is a usr route", req.params)
    let caseinsensitive = new RegExp(req.params.key, "i");
    let data = await usermodel.find({
        $or: [
            { "name": { $regex: caseinsensitive } },
            { "city": { $regex: caseinsensitive } }
        ]
    })
    resp.send(data)
});


module.exports = route;