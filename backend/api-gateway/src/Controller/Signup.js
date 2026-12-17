const User =require('../../models/User')
const bcrypt=require('bcryptjs')
const bloomfilter=require('bloom-filter')
const {addEmail, mightExist}=require('../Utils/emailbloom');
const { default: mongoose } = require('mongoose');
const signup=async(res,req)=>{
    try{
        const {name , email , password }=req.body; 
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"all field  are required"
            })
        } 
        const normalizedEmail = email.trim().toLowerCase();
        if (mightExist(normalizedEmail)){
            const existingUser=await User.findOne({email:normalizedEmail}); 
        }
        if (existingUser){
            return res.status(409).json ({
                success:false, 
                message:'Email already Registred'
            })

        }
        const hashedPassword=await bcrypt.hash(password, 10)
        const newUser=await User.create({
            name , 
            email:normalizedEmail,
            password:hashedPassword

        });
        addEmail(normalizedEmail)
        res.status(201).json({
            success: true, 
            message:"successfully User created "
            ,userId:newUser._id,
            name:newUser.name 
           , email:newUser.email

        })

    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}
module.exports={signup}