const studentModel = require("../model/studentModel");
const express = require("express");
const router = express.Router();

router.get("/student", async(req, resp)=>{
    let data = await studentModel.find()
    console.log(data);
    resp.send(data)    
})

router.get("/student/:_id", async(req, resp)=>{
    let data = await studentModel.find(req.params)
    resp.send(data)
})

router.post("/student", async(req, resp)=>{
    try{
        console.log("FULL BODY:",req.body);
        const{firstname, lastname, loginId, collegeId, moblieno} = req.body
        console.log("post Route",{firstname, lastname, loginId, collegeId, moblieno});
        
        let data = new studentModel({firstname, lastname, loginId, collegeId, moblieno})
        await data.save()
        resp.send(data)
    }catch(err){
        console.log("this is a server error", err);
        resp.status(500).send("this is a server / network error")
    }
})

router.delete("/student/:_id", async(req, resp)=>{
    console.log("student delete", req.body);
    let data = await studentModel.deleteOne(req.params)
    resp.send(data)
})

// update student
router.put("/student/:_id", async(req, resp)=>{
    console.log("student put", req.body);
    let data = await studentModel.updateOne(req.params, {$set: req.body});
    resp.send(data);
})

module.exports = router;