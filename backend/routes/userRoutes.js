const express= requir("express");
const router=express.Router();
const User=require("../model/users");
const bcrypt=require('bcrypt');

// Register

router.register("/register",async(req,res)=>{
    try {
        const {name,email,password}=req.body;
        if(!name||!email||!password) return res.status(400).json({status:false,message:"All Filled required"});
        const existingUser=await User.findOne({email});
        if(existingUser) return res.status(400).json({status:false,message:"Email Already Exist"});
        const hashpassword=await bcrypt.hash(password);
        const newUser=new User({name,email,password:hashpassword});
        newUser.save();
        return res.status(201).json({status:true,message:"Register Success"})
    } catch (error) {
        return res.status(400).json({status:false,message:error});
    }
})