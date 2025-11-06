const express = require("express");
const router = express.Router();

const {getById,getResume,postResume,updateResume,deleteResume} = require('../controllers/resumeController');

router.get("/", getResume);


router.get("/:id", getById);


router.post("/", postResume);


router.put("/:id", updateResume);


router.delete("/:id", deleteResume);

module.exports = router;
