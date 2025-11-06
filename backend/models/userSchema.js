const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    profilePic: { type: String, default: `https://i.pravatar.cc/150?u=${Date.now()}` },
  },
  { timestamps: true }
);

const User = mongoose.model("PUser", userSchema);

module.exports = User;
