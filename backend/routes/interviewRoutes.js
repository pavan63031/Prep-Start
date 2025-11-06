const express = require("express");
const router = express.Router();
const { addInterview, getInterviews } = require("../controllers/interviewController");

router.post("/interview", addInterview);


router.get("/interview/user/:id", getInterviews);

module.exports = router;
