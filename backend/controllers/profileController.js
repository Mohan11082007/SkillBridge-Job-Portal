const User = require("../models/User");
const { uploadBuffer, cloudinary } = require("../utils/cloudinary");

exports.getProfile = async (req, res) => res.json({ user: req.user });

exports.updateProfile = async (req, res) => {
  try {
    const fields = ["name", "phone", "location", "experience", "education"];
    fields.forEach(key => { if (req.body[key] !== undefined) req.user[key] = req.body[key]; });
    if (req.body.skills !== undefined) {
      req.user.skills = Array.isArray(req.body.skills) ? req.body.skills : req.body.skills.split(",").map(s => s.trim()).filter(Boolean);
    }
    await req.user.save();
    res.json({ message: "Profile updated", user: req.user });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Choose a PDF or Word resume" });
    if (!process.env.CLOUDINARY_CLOUD_NAME) return res.status(503).json({ message: "Configure Cloudinary credentials in backend/.env first" });
    if (req.user.resumePublicId) await cloudinary.uploader.destroy(req.user.resumePublicId, { resource_type: "raw" });
    const result = await uploadBuffer(req.file.buffer, req.file.originalname);
    req.user.resumeUrl = result.secure_url;
    req.user.resumePublicId = result.public_id;
    await req.user.save();
    res.json({ message: "Resume uploaded", resumeUrl: req.user.resumeUrl });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
