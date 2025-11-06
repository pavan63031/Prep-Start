const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Resume = require("../models/resumeSchema");


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });


router.post("/", upload.single("file"), async (req, res) => {
  try {
    
    const personal = JSON.parse(req.body.personal || "{}");
    const skills = JSON.parse(req.body.skills || "[]");
    const education = JSON.parse(req.body.education || "[]");
    const experience = JSON.parse(req.body.experience || "[]");
    const projects = JSON.parse(req.body.projects || "[]");
    const certifications = JSON.parse(req.body.certifications || "[]");
    const languages = JSON.parse(req.body.languages || "[]");

    const newResume = new Resume({
      personal,
      summary: req.body.summary,
      skills,
      education,
      experience,
      projects,
      certifications,
      languages,
      hobbies: req.body.hobbies,
      uploadedFile: req.file ? req.file.filename : null,
    });

    const savedResume = await newResume.save();
    res.status(201).json(savedResume);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
