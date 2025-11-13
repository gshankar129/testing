const express = require("express");
const mongoose = require("mongoose");
// const staffRouter = require("./route/staff.js");
const passwordrouter=require("./route/password.js");
const studentrouter = require("./route/student.js");
const userrouter =require("./route/userroute.js");

const app = express();

app.use(express.json()); // Important for parsing JSON request body
//app.use("/api/staff", staffRouter); // Mount router

mongoose.connect("mongodb://localhost:27017/yourdbname")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// app.use("/api",passwordrouter);
// app.use("/api",studentrouter);

app.use("/api",userrouter);


app.listen(8080, () => {
  console.log("Server running on http://localhost:8080");
});
