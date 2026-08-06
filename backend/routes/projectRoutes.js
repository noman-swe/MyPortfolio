const express = require('express');
const router = express.Router();
const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');

// Public Routes (যে কেউ প্রজেক্ট দেখতে পারবে)
router.get('/', getProjects);
router.get('/:id', getProjectById);

// Protected Routes (শুধুমাত্র লগইন করা অ্যাডমিন প্রজেক্ট যোগ/পরিবর্তন/ডিলেট করতে পারবে)
router.post('/', protect, createProject);  
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);

module.exports = router;

// পাবলিক ও প্রাইভেট এন্ডপয়েন্টগুলো আলাদা করে সেট করা হচ্ছে।