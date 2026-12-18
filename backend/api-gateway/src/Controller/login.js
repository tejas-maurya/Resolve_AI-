const User = require('../../models/User')
const bcrypt = require("bcryptjs");
const generateToken=require('../Utils/generateToken')
const { addEmail, mightExist } = require("../Utils/emailbloom");
const login=async(req,res)=>{
   try{ const {email,password}=req.body; 
    if (!email || !password){
        return  res.status(400).json({
            success: false , 
            message:"all field are not found !"
        })

    }
    // using bloom filter checking it is present  or not 
    const normalisedEmail = email.trim().toLowerCase(); 

    if(!mightExist(normalisedEmail)){
        return res.status(401).json({
            success:false, 
            message:"invalid email or password"
        }); 
    }

    // campare password 
    const user=await User.findOne({email:normalisedEmail}); 
    if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }
    const isMatch=await bcrypt.compare(password, user.password); 
    if(!isMatch){
        return res.status(400).json({
            success:false,
            message:"invalide email or password "
        })
    }
    const token = generateToken(user._id); 
       res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });
          return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
}catch(err){
    console.error(`login error ${err}`); 
    return res.status(500).json({
        success: false ,
        message :"Internal server error "
    });
}

}
module.exports={login};