const roleModel = require("../model/roleModel");
const express = require("express");
const router = express.Router();

// find all data into data base
router.get("/role", async (req, resp) => {
    let data = await roleModel.find()
    console.log(data);
    resp.send(data);
})

// find one data into data base
router.get("/role/:_id", async (req, resp) => {
    let data = await roleModel.find(req.params)
    resp.send(data);
})

// add data into database   post api
router.post("/role", async (req, resp) => {
    try {
         console.log("FULL BODY:", req.body);
         const {name, description } = req.body
         console.log(" post route", {name, description });

        let data = new roleModel({name, description})
        await data.save()
        resp.send(data)
    } catch (err) {
        console.log("this is a server error", err);
        resp.status(500).send("this is a network / server problem")
    }
})

// delete data into database
router.delete("/role/:_id", async(req , resp)=>{
    console.log("user data" , req.body);
    let data = await roleModel.deleteOne(req.params)
    resp.send(data)
});

// update data
router.put("/role/:_id", async(req , resp)=>{
    console.log("data put", req.body);
    let data = await roleModel.updateOne(req.params, {$set: req.body})
    resp.send(data)
})

module.exports = router;