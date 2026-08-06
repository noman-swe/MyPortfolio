const express = require("express");
const router = express.Router();
const {
  sendMessage,
  getMessages,
  getMessageById,
  markAsRead,
  deleteMessage,
} = require("../controllers/messageController");
const { protect } = require("../middleware/authMiddleware");

// Public Route (ওয়েবসাইটের সাধারণ ভিজিটরদের জন্য)
router.post("/", sendMessage);

// Protected Routes (শুধুমাত্র ড্যাশবোর্ডে লগইন করা অ্যাডমিনের জন্য)
router.get("/", protect, getMessages);
router.get("/:id", protect, getMessageById);
router.put("/:id", protect, markAsRead);
router.delete("/:id", protect, deleteMessage);

module.exports = router;
