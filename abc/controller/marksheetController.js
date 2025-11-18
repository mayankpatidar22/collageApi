const { log } = require('node:console');
const marksheetModel = require('../model/marksheetModel');
// const marksheetmodel = require('../model/marksheetModel')
const express = require("express")
const router = express.Router();

router.get("/marksheet", async(req , resp)=>{
    let data = await marksheetModel.find()
    console.log(data);
    resp.send(data)  
})

router.get("/marksheet/:_id", async(req, resp)=>{
    let data = await marksheetModel.find(req.params)
    resp.send(data)
})

router.post("/marksheet", async(req, resp)=>{
    try {
       console.log("Full Boby",req.body);
        const{studendname, rollnumber, physics, chemistry, maths } = req.body
        console.log("Post Route" , studendname, rollnumber ,physics ,chemistry, maths);
        
        let data = new marksheetModel({studendname, rollnumber, physics, chemistry, maths})
        await data.save()
        resp.send(data)
    } catch (error) {
        console.log("this  is server error", error);
        resp.status(500).send("this is a network error/ server error")
    }
})

router.delete("/marksheet/:_id", async(req, resp)=>{
    console.log("marksheet delete", req.body);
    let data = await marksheetModel.deleteOne(req.params)
    resp.send(data)
})

router.put("/marsheet/:_id", async(req, resp)=>{
    try {
        const data = await marksheetModel.updateOne({ _id: req.params._id }, { $set: req.body });
        resp.send(data);
    } catch (error) {
        console.log(" put /marksheet error:" , error);
        resp.status(500).send("update error")
    }
})

module.exports = router;