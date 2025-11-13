const mongoose=require("mongoose");
const {stringify} = require("querystring");

const staffSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        unique:true,

    },
    department : {
        type :String

    },
    phoneno:{
        type:Number,
        required:true,
    },
    address:{
        type : String
    }


})
   

const staffModel=new mongoose.model("staff",staffSchema)
module.exports=staffModel;