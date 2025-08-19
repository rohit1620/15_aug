const express=require("express");

const app=express();

app.get("/",(req,res)=>{
    res.json({data:"malav rohit"})
})

app.listen(5000,()=>{
    console.log("Server Runnig port on 5000");
    
})