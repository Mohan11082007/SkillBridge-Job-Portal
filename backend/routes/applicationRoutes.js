const router = require("express").Router();
const c = require("../controllers/applicationController");
const { protect, allowRoles } = require("../middleware/authMiddleware");
router.post("/:jobId", protect, allowRoles("candidate"), c.apply);
router.get("/mine", protect, allowRoles("candidate"), c.myApplications);
router.get("/recruiter/all", protect, allowRoles("recruiter", "admin"), c.recruiterApplications);
router.patch("/:id/status", protect, allowRoles("recruiter", "admin"), c.updateStatus);
router.get("/notifications/mine", protect, c.notifications);
module.exports = router;
