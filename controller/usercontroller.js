const user=require("../model/user");
const bcrypt=require("bcrypt");
const saltRounds=8;

const registerUser=async(req,res)=>{
  try {
    const { username,email,phoneno,address,password } = req.body;

    if (!username || !email || !phoneno || !address || !password) {
      return res.status(400).json({ status: false, message: "Missing name or phoneno or email or password" });
    }

    const hashedPassword= await bcrypt.hash(password, saltRounds);

    // Make sure the key matches your Mongoose schema
    const data = await user.create({ username,email, phoneno,address, password: hashedPassword });

    return res.status(200).json({ status: true, message: "Stored successfully", data });   
  }catch(error){
    console.error(error);
    return res.status(500).json({ status: false, message: "Server error", error: error.message });
  }
}
   
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ status: false, message: "Missing email or password" });
        }

        const userData = await user.findOne({ email });
        console.log(userData);
        if (!userData) {
            return res.status(404).json({ status: false, message: "User not found"});
        }

        const isPassword = await bcrypt.compare(password, userData.password);

        if (isPassword) {
            return res.status(200).json({ status: true, message: "Login successfully" });
        } else {
            return res.status(400).json({ status: false, message: "Invalid password" });
        }

    } catch (error) {
        return res.status(500).json({ status: false, message: "Something went wrong", error: error.message });
    }
};

cd


module.exports= {registerUser,login};



