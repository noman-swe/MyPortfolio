const express = require("express");
const router = express.Router();
const {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");
const { protect } = require("../middleware/authMiddleware");

// Public Routes
router.get("/", getBlogs);
router.get("/:id", getBlogById);

// Protected Routes (অ্যাডমিন কেবল ক্রিয়েট, আপডেট, ডিলেট করতে পারবে)
router.post("/", protect, createBlog);
router.put("/:id", protect, updateBlog);
router.delete("/:id", protect, deleteBlog);

module.exports = router;
