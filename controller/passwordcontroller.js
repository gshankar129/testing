const Password = require("../model/passwordmodel.js");
const bcrypt = require("bcrypt");
const jwt=require("jsonwebtoken");
const saltRounds = 8;
const JWT_SECRET="MY SUPER SECRET KEY";


const setPassword = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ status: false, message: "Missing identifier or password" });
    }

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Make sure the key matches your Mongoose schema
    const data = await Password.create({ identifier, password: hashedPassword });

    return res.status(200).json({ status: true, message: "Stored successfully", data });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ status: false, message: "Server error", error: error.message });
  }
};


const login=async(req,res)=>{
    try {
    const { identifier, password } = req.body;

    if (!identifier  || !password) {
      return res.status(400).json({ status: false, message: "Missing identifier or password" });
    }
     const userData=await Password.findOne({identifier});
     console.log(userData.password);
     const isPassword=await bcrypt.compare(password,userData.password);
     if(isPassword){
        const token = jwt.sign(
      { id: userData._id, identifier: userData.identifier },
      JWT_SECRET,   
      { expiresIn: "1h" } // Token expires in 1 hour
    );
    res.cookie("token",token,{
        httpOnly:true,
        secure:false,
        sameSite:true,
        maxAge:15*24*60*60*1000,
    });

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

module.exports = { setPassword,login };
