const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  skills: [String],
  experience: String,
  salary: String,
  employmentType: { type: String, default: "Full-time" },
  recruiter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Job", jobSchema);
