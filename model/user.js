const mongoose=require("mongoose");

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        unique:true,

    },
    phoneno:{
        type:Number,
        required:true
    },
    address:{
        type :String,
        required:true
    },
    password:{
        type:String,
        reuired:true
    }
})

const userModel=new mongoose.model("User",userSchema)
module.exports=userModel;