const {setPassword, login}=require("../controller/passwordcontroller.js")
const express=require("express")
const passwordrouter=express.Router();

passwordrouter.post("/password",setPassword);
passwordrouter.post("/login",login);

module.exports=passwordrouter;