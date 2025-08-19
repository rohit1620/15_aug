const express= requir("express");
const router=express.Router();
const User=require("../model/users");
const bcrypt=require('bcrypt');



// Register
                                                                                                                                                                                                                                                                                                                      

router.post("/register",async(req,res)=>{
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

// /logn

router.post("/login",async(req,res)=>{
    try {
        const {email,password}=req.body;
        if(!email||!password) return res.status(400).json({status:false,messsage:"All Field Required"});
        const user=await User.findOne({email});
        if(!user||!(await bcrypt.compare(password,user.password))) return res.status(400).json({status:false,message:"Invailed Crediantial"})
         return res.status(201).json({status:true,message:"Login Success"})   
    } catch (error) {
        res.status(400).json({status:false,message:error})
    }
})
