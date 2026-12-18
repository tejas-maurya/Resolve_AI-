const express = require("express");
const router = express.Router();

const {logout}=require('../Controller/logout')
const { signup } = require("../Controller/Signup");
const {login}=require('../Controller/login')
router.post('/login',login); 
router.post("/signup", signup);
router.post('/logout',logout)

module.exports = router;