const express = require("express");
const router = express.Router();
const { uploadImage, deleteImage } = require("../controllers/uploadController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Single image upload route ('image' হলো form-data-র key name)
// router.post('/', protect, upload.single('image'), uploadImage);
router.post("/", upload.single("image"), uploadImage);

// Delete image from Cloudinary route
router.delete("/", protect, deleteImage);

module.exports = router;
