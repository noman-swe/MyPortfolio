const cloudinary = require("../config/cloudinary");

// @desc    Upload Single Image to Cloudinary
// @route   POST /api/upload
// @access  Private (Admin Only)
exports.uploadImage = async (req, res) => {
  //   console.log(req.headers["content-type"]);
  //   console.log(req.file);
  //   console.log(req.body);
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Please upload an image file" });
    }

    // Buffer data-কে base64 এ কনভার্ট করে Cloudinary-তে আপলোড
    const fileBase64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const result = await cloudinary.uploader.upload(fileBase64, {
      folder: "portfolio_uploads", // Cloudinary ডিরেক্টরি
    });

    res.status(200).json({
      success: true,
      message: "Image uploaded successfully",
      data: {
        url: result.secure_url,
        public_id: result.public_id,
      },
    });
  } catch (error) {
    console.error("===== Cloudinary Upload Error =====");
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete Image from Cloudinary
// @route   DELETE /api/upload
// @access  Private (Admin Only)
exports.deleteImage = async (req, res) => {
  try {
    const { public_id } = req.body;

    if (!public_id) {
      return res.status(400).json({
        success: false,
        message: "Public ID is required to delete an image",
      });
    }

    await cloudinary.uploader.destroy(public_id);

    res.status(200).json({
      success: true,
      message: "Image deleted from Cloudinary successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
