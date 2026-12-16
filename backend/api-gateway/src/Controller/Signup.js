const User =require('../../models/User')
const bcrypt=require('bcryptjs')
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
        
    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}