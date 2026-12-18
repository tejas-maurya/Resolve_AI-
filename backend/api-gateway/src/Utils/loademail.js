const User=require('../../models/User')
const {addEmail}=require('./emailbloom')
const loadmail=async()=>{
    const users=await User.find({},{email:1,_id:0})
    users.forEach((user)=>{
        addEmail(user.email);
    })
    console.log(`bloom filter  loaded ${users.length} emails`)
}
module.exports={loadmail};