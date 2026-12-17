const express=require('express')
const app=express();
const connect=require('../config/db')
const authRoutes = require("./routes/SignupRoute");
app.use(express.json());
app.use("/api/auth", authRoutes);
app.get('/',(res,req)=>{
    res.send('<h1>Hello</h1>');
});


connect();

const port=3000; 
app.listen(port ,()=>{
    console.log(`server is running in port ${port}`)
}) 