// এন্ডপয়েন্ট নির্ধারণ করে দেওয়া:
const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getMe,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe); // protect মিডলওয়্যার প্রাইভেট রাউট রক্ষা করছে

module.exports = router;
