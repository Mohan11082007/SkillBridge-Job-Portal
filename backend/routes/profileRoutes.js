const router = require("express").Router();
const c = require("../controllers/profileController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
router.get("/", protect, c.getProfile);
router.put("/", protect, c.updateProfile);
router.post("/resume", protect, upload.single("resume"), c.uploadResume);
module.exports = router;
