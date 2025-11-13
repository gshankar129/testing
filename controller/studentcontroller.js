const student = require("../model/studentmodel.js")
const bcrypt =require("bcrypt");
const saltRounds = 8;


const addstudent=async(req,res)=>{
  try {
    const { name,phoneno,identifier, password } = req.body;

    if (!name || !phoneno || !identifier || !password) {
      return res.status(400).json({ status: false, message: "Missing name or phoneno identifier or password" });
    }

    const hashedPassword= await bcrypt.hash(password, saltRounds);

    // Make sure the key matches your Mongoose schema
    const data = await student.create({ name, phoneno, identifier, password: hashedPassword });

    return res.status(200).json({ status: true, message: "Stored successfully", data });   
  }catch(error){
    console.error(error);
    return res.status(500).json({ status: false, message: "Server error", error: error.message });
  }
}
   
const login=async(req,res)=>{
    try{
        const { identifier, password } = req.body;

        if (!identifier  || !password) {
        return res.status(400).json({ status: false, message: "Missing identifier or password" });
        }
        const userData=await Password.findOne({identifier});
        console.log(userData.password);
        const isPassword=await bcrypt.compare(password,userData.password);
        if(isPassword){
            return res.status(200).json({ status: false, message: "login succesfully",token:token });
        }
        else if(!isPassword){
            return res.status(400).json({ status: false, message: "login failed" });
        }
    }
    catch(error){
        return res.status(400).json({ status: false, message: "password galat hai" ,error:error.message});
    }
    
}


module.exports= { addstudent,login };