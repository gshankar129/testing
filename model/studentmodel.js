const mongoose = require("mongoose");

const studentSchema =new mongoose.Schema({
   name:{
        type:String,
        required:true
    },
    phoneno:{
        type:Number,
        required:true
    },
    identifier:{
        type:String
    },
    password:{
        type:String
    }
})

const student = mongoose.model("Student",studentSchema);
module.exports = student;