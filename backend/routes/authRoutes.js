const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userSchema");

const {signup,login} = require('../controllers/authController');
const router = express.Router();

// Signup
router.post("/signup", signup);
// Login
router.post("/login", login);

module.exports = router;
