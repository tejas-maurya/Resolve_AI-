const mongoose =require('mongoose')
const UserSchema= new mongoose.Schema(
    {
        name:{
            type:String,
            require:true ,
            trim:true 
        },
        email:{
            type:String, 
            require:true,
            unique:true ,
            require:true , 
            lowercase:true ,
            trim: true
        },
        password:{
            type:String, 
            required: true 
        }
        ,
        role:{
            type:String ,
            enum:['User','admin']
            ,default:'User'

        }
        ,isVerified:{
            type:Boolean, 
            default: false 
        }


    },{
        timestamps:true 
    }
);
const User=mongoose.model('User',UserSchema)
module.exports=User;