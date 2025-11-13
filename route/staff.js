const express = require("express");
const { getStaff, storeStaff } = require("../controller/staffcontroller.js");

const staffrouter = express.Router();

staffrouter.get("/getStaff", getStaff);
staffrouter.post("/storeStaff", storeStaff);

module.exports = staffrouter;
