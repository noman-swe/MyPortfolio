const express = require("express");
const router = express.Router();
const {
  getSettings,
  updateSettings,
} = require("../controllers/settingController");
const { protect } = require("../middleware/authMiddleware");

// Public Route (যে কেউ ওয়েবসাইটে আপনার ইনফরমেশন দেখতে পাবে)
router.get("/", getSettings);

// Protected Route (শুধুমাত্র অ্যাডমিন সেটিং পরিবর্তন করতে পারবে)
router.put("/", protect, updateSettings);

module.exports = router;
