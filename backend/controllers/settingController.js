const Setting = require('../models/Setting');

// @desc    Get settings / personal profile info
// @route   GET /api/settings
// @access  Public (ওয়েবসাইটের সবাই আপনার ইনফরমেশন দেখতে পাবে)
exports.getSettings = async (req, res) => {
  try {
    let setting = await Setting.findOne();

    // যদি ডাটাবেজে এখনো কোনো সেটিং না থাকে, তবে একটি ডিফল্ট ডকুমেন্ট তৈরি করবে
    if (!setting) {
      setting = await Setting.create({});
    }

    res.status(200).json({
      success: true,
      data: setting,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update settings / personal profile info
// @route   PUT /api/settings
// @access  Private (Admin Only)
exports.updateSettings = async (req, res) => {
  try {
    let setting = await Setting.findOne();

    if (!setting) {
      // যদি আগে সেটিং না তৈরি হয়ে থাকে তবে নতুন ক্রিয়েট করবে
      setting = await Setting.create(req.body);
    } else {
      // থাকলে ডাটা আপডেট করবে
      setting = await Setting.findOneAndUpdate({}, req.body, {
        new: true,
        runValidators: true,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Settings updated successfully',
      data: setting,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};