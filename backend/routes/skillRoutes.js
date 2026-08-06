const express = require("express");
const router = express.Router();
const {
  getSkills,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill,
} = require("../controllers/skillController");
const { protect } = require("../middleware/authMiddleware");

// Public Routes (সবাই দেখতে পারবে)
router.get("/", getSkills);
router.get("/:id", getSkillById);

// Protected Routes (শুধু অ্যাডমিন ম্যানিপুলেট করতে পারবে)
router.post("/", protect, createSkill);
router.put("/:id", protect, updateSkill);
router.delete("/:id", protect, deleteSkill);

module.exports = router;
