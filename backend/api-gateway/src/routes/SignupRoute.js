const express = require("express");
const router = express.Router();

const { signup } = require("../Controller/Signup");
const {login}=require('../Controller/login')
router.post('/login',login); 
router.post("/signup", signup);


module.exports = router;