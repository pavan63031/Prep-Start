const express = require("express");
const axios = require("axios");
const {getAptitude,getCoding,getHr} = require('../controllers/testController');

const router = express.Router();


router.get("/aptitude",getAptitude);

router.get("/coding", getCoding);


router.get("/hr", getHr);

module.exports = router;
