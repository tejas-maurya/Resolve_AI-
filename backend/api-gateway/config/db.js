const mongoose=require('mongoose')
require("dotenv").config({
    path: require("path").resolve(__dirname, "../.env")
});
const  connectDB=async()=> {
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log('MongDB Connected Successfully ')

    }catch(error){
        console.error('mongodb connection error',error.message)
        process.exit(1)
    }
}
module.exports=connectDB;