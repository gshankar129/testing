const {registerUser,login}=require("../controller/usercontroller.js");
const express = require("express");
const userRouter = express.Router();

userRouter.post("/user",registerUser);
userRouter.post("/login",login);
userRouter.get("/getdata",userData);

module.exports =userRouter;