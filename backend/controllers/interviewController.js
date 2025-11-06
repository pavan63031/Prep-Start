// const Interview = require('../models/interviewSchema');

// exports.addInterview = async (req,res) => {
// try {
//     const { company, role, date, status,salary } = req.body;

//     if (!company || !role || !date || !salary) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const newInterview = new Interview({ company, role, date, status,salary });
//     await newInterview.save();

//     res.status(201).json({ message: "Interview added successfully", interview: newInterview });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// }

// exports.addInterview = async (req, res) => {
//   try {
//     const { company, role, date, status, salary, user } = req.body;

//     if (!company || !role || !date || !user) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const newInterview = new Interview({ company, role, date, status, salary, user });
//     await newInterview.save();

//     res.status(201).json({ message: "Interview added successfully", interview: newInterview });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };



// exports.getInterviews = async (req, res) => {
//   try {
//     const userId = req.params.id;
//     if (!userId) return res.status(400).json({ message: "User ID required" });

//     const interviews = await Interview.find({ user: userId }).sort({ date: -1 });
//     res.status(200).json(interviews);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

const Interview = require("../models/interviewSchema");

// Add new interview
exports.addInterview = async (req, res) => {
  try {
    const { company, role, date, status, salary, user } = req.body;

    if (!company || !role || !date || !user) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newInterview = new Interview({ company, role, date, status, salary, user });
    await newInterview.save();

    res.status(201).json({ message: "Interview added successfully", interview: newInterview });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get interviews for a specific user
exports.getInterviews = async (req, res) => {
  try {
    const userId = req.params.id;
    if (!userId) return res.status(400).json({ message: "User ID required" });

    const interviews = await Interview.find({ user: userId }).sort({ date: -1 });
    res.status(200).json(interviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
