const Application = require("../models/Application");
const Job = require("../models/Job");
const Notification = require("../models/Notification");
const sendEmail = require("../utils/sendEmail");

exports.apply = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job || !job.active) return res.status(404).json({ message: "Job is unavailable" });
    if (job.recruiter.equals(req.user._id)) return res.status(400).json({ message: "You cannot apply to your own job" });
    const application = await Application.create({
      job: job._id, candidate: req.user._id, coverLetter: req.body.coverLetter || ""
    });
    await Notification.create({ user: job.recruiter, message: `${req.user.name} applied for ${job.title}` });
    await sendEmail(req.user.email, "Application submitted", `Your application for ${job.title} has been submitted.`);
    res.status(201).json({ message: "Application submitted", application });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: "You have already applied for this job" });
    res.status(500).json({ message: err.message });
  }
};

exports.myApplications = async (req, res) => {
  const applications = await Application.find({ candidate: req.user._id })
    .populate("job").sort({ createdAt: -1 });
  res.json({ applications });
};

exports.recruiterApplications = async (req, res) => {
  const jobs = await Job.find({ recruiter: req.user._id }).select("_id");
  const applications = await Application.find({ job: { $in: jobs.map(j => j._id) } })
    .populate("job").populate("candidate", "name email phone skills experience resumeUrl")
    .sort({ createdAt: -1 });
  res.json({ applications });
};

exports.updateStatus = async (req, res) => {
  try {
    const allowed = ["Under Review", "Shortlisted", "Rejected", "Hired"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid application status" });
    const application = await Application.findById(req.params.id).populate("job").populate("candidate");
    if (!application || !application.job.recruiter.equals(req.user._id)) return res.status(404).json({ message: "Application not found" });
    application.status = req.body.status;
    await application.save();
    await Notification.create({ user: application.candidate._id, message: `Your application for ${application.job.title} is now ${application.status}` });
    await sendEmail(application.candidate.email, "Application status updated", `Your application for ${application.job.title} is now ${application.status}.`);
    res.json({ message: "Status updated", application });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.notifications = async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
  res.json({ notifications });
};
