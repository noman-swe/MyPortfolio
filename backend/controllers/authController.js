const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Helper Function: JWT Token Generate করা
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "30d",
  });
};

// @desc    Register Admin User (প্রাথমিক সেটআপের জন্য)
// @route   POST /api/auth/register
// @access  Public
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // ১. ইউজার ইতিমধ্যে আছে কি না তা দেখা
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    // ২. নতুন ইউজার তৈরি করা
    const user = await User.create({ name, email, password });

    // ৩. রেসপন্স প্রদান
    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Login Admin User
// @route   POST /api/auth/login
// @access  Public
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ১. ইমেইল ও পাসওয়ার্ড দেওয়া হয়েছে কি না চেক
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide email and password" });
    }

    // ২. ইউজার খুঁজে বের করা (পাসওয়ার্ডসহ, কারণ Model-এ select: false দেওয়া আছে)
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    // ৩. পাসওয়ার্ড চেক
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    // ৪. রেসপন্স প্রদান
    res.status(200).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get Current Logged in Admin Profile
// @route   GET /api/auth/me
// @access  Private (Protected Route Test করার জন্য)
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// note: এখানে ইউজার রেজিস্টার, লগইন এবং বর্তমান ইউজার প্রোফাইল পাওয়ার বিজনেস লজিক থাকবে।
