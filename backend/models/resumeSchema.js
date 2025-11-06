const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
  title: String,
  subtitle: String,
  start: String,
  end: String,
  description: String,
  link: String,
});

const ResumeSchema = new mongoose.Schema({
  personal: {
    name: String,
    email: String,
    phone: String,
    address: String,
    linkedin: String,
    portfolio: String,
  },
  summary: String,
  skills: [String],
  education: [ItemSchema],
  experience: [ItemSchema],
  projects: [ItemSchema],
  certifications: [ItemSchema],
  languages: [String],
  hobbies: String,
  uploadedFile: String, // filename of uploaded resume
}, { timestamps: true });

module.exports = mongoose.model("Resume", ResumeSchema);
