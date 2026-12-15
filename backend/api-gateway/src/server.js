const express=require('express')
const app=express(); 
app.get('/',(res,req)=>{
    res.send('<h1>Hello</h1>');
});
const port=3000; 
app.listen(port ,()=>{
    console.log(`server is running in port ${port}`)
}) 