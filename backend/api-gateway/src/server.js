const express=require('express')
const app=express();
const connect=require('../config/db')
app.get('/',(res,req)=>{
    res.send('<h1>Hello</h1>');
});


connect();

const port=3000; 
app.listen(port ,()=>{
    console.log(`server is running in port ${port}`)
}) 