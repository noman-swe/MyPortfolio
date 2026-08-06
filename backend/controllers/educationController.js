const Education = require("../models/Education");

// @desc    Get all education records
// @route   GET /api/education
// @access  Public
exports.getEducation = async (req, res) => {
  try {
    const educationList = await Education.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: educationList.length,
      data: educationList,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single education record by ID
// @route   GET /api/education/:id
// @access  Public
exports.getEducationById = async (req, res) => {
  try {
    const education = await Education.findById(req.params.id);
    if (!education) {
      return res
        .status(404)
        .json({ success: false, message: "Education record not found" });
    }
    res.status(200).json({
      success: true,
      data: education,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new education record
// @route   POST /api/education
// @access  Private (Admin Only)
exports.createEducation = async (req, res) => {
  try {
    const education = await Education.create(req.body);
    res.status(201).json({
      success: true,
      data: education,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update education record
// @route   PUT /api/education/:id
// @access  Private (Admin Only)
exports.updateEducation = async (req, res) => {
  try {
    let education = await Education.findById(req.params.id);
    if (!education) {
      return res
        .status(404)
        .json({ success: false, message: "Education record not found" });
    }

    education = await Education.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: education,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete education record
// @route   DELETE /api/education/:id
// @access  Private (Admin Only)
exports.deleteEducation = async (req, res) => {
  try {
    const education = await Education.findById(req.params.id);
    if (!education) {
      return res
        .status(404)
        .json({ success: false, message: "Education record not found" });
    }

    await education.deleteOne();
    res.status(200).json({
      success: true,
      message: "Education record removed successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
