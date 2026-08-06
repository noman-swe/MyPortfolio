const express = require('express');
const router = express.Router();
const {
  getEducation,
  getEducationById,
  createEducation,
  updateEducation,
  deleteEducation,
} = require('../controllers/educationController');
const { protect } = require('../middleware/authMiddleware');

// Public Routes
router.get('/', getEducation);
router.get('/:id', getEducationById);

// Protected Routes (অ্যাডমিন কেবল ক্রিয়েট, আপডেট, ডিলেট করতে পারবে)
router.post('/', protect, createEducation);
router.put('/:id', protect, updateEducation);
router.delete('/:id', protect, deleteEducation);

module.exports = router;