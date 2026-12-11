const Job = require("../models/Job");

exports.listJobs = async (req, res) => {
  try {
    const { search, location, skill, experience } = req.query;
    const filter = { active: true };
    if (search) filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { company: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } }
    ];
    if (location) filter.location = { $regex: location, $options: "i" };
    if (skill) filter.skills = { $in: [new RegExp(skill, "i")] };
    if (experience) filter.experience = { $regex: experience, $options: "i" };
    const jobs = await Job.find(filter).populate("recruiter", "name").sort({ createdAt: -1 });
    res.json({ jobs });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getJob = async (req, res) => {
  const job = await Job.findById(req.params.id).populate("recruiter", "name email");
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json({ job });
};

exports.createJob = async (req, res) => {
  try {
    const { title, company, location, description, skills, experience, salary, employmentType } = req.body;
    if (!title || !company || !location || !description) return res.status(400).json({ message: "Title, company, location and description are required" });
    const job = await Job.create({
      title, company, location, description,
      skills: Array.isArray(skills) ? skills : (skills || "").split(",").map(s => s.trim()).filter(Boolean),
      experience, salary, employmentType, recruiter: req.user._id
    });
    res.status(201).json({ job });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.updateJob = async (req, res) => {
  const job = await Job.findOne({ _id: req.params.id, recruiter: req.user._id });
  if (!job) return res.status(404).json({ message: "Job not found or not yours" });
  Object.assign(job, req.body);
  if (typeof req.body.skills === "string") job.skills = req.body.skills.split(",").map(s => s.trim()).filter(Boolean);
  await job.save();
  res.json({ job });
};

exports.deleteJob = async (req, res) => {
  const job = await Job.findOneAndDelete({ _id: req.params.id, recruiter: req.user._id });
  if (!job) return res.status(404).json({ message: "Job not found or not yours" });
  res.json({ message: "Job deleted" });
};

exports.myJobs = async (req, res) => {
  const jobs = await Job.find({ recruiter: req.user._id }).sort({ createdAt: -1 });
  res.json({ jobs });
};
