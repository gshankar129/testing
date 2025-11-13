const {addstudent,login}=require("../controller/studentcontroller.js");
const express = require("express");
const studentrouter = express.Router();

studentrouter.post("/student",addstudent);
studentrouter.post("/login",login);

module.exports = studentrouter;