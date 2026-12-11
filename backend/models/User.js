const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["candidate", "recruiter", "admin"], default: "candidate" },
  phone: String,
  location: String,
  skills: [String],
  experience: String,
  education: String,
  resumeUrl: String,
  resumePublicId: String
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
