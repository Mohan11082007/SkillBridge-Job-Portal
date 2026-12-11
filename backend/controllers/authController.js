const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const tokenFor = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
const safeUser = user => ({
  id: user._id, name: user.name, email: user.email, role: user.role,
  phone: user.phone, location: user.location, skills: user.skills,
  experience: user.experience, education: user.education, resumeUrl: user.resumeUrl
});

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required" });
    if (password.length < 6) return res.status(400).json({ message: "Password must contain at least 6 characters" });
    // Public registration intentionally cannot create admin accounts.
    const accountRole = ["candidate", "recruiter"].includes(role) ? role : "candidate";
    if (await User.findOne({ email })) return res.status(409).json({ message: "Email is already registered" });
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hashed, role: accountRole });
    res.status(201).json({ token: tokenFor(user._id), user: safeUser(user) });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    res.json({ token: tokenFor(user._id), user: safeUser(user) });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.me = (req, res) => res.json({ user: safeUser(req.user) });
