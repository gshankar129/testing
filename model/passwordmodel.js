const mongoose=require("mongoose");

const passwordSchema=new mongoose.Schema({
    identifier:{
        type:String
    },
    password:{
        type:String
    }
})
const password = mongoose.model("Password",passwordSchema);
module.exports=password