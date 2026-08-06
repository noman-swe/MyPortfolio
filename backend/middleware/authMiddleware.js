// যেসব API প্রাইভেট থাকবে (যেমন Content Create/Update/Delete), সেগুলোতে প্রবেশ করার আগে ইউজারের পাঠানো JWT টোকেনটি ভ্যালিড কি না তা চেক করার জন্য এই মিডলওয়্যার।
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  // Header authorization এ Bearer token চেক করা
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // "Bearer <token>" থেকে শুধু টোকেন আলাদা করা
      token = req.headers.authorization.split(" ")[1];

      // Token verify করা
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Decoded token-এর ID থেকে ইউজার ডাটা বের করে req.user এ যুক্ত করা (পাসওয়ার্ড ছাড়া)
      req.user = await User.findById(decoded.id).select("-password");

      next(); // পরের মিডলওয়্যার বা কন্ট্রোলারে নিয়ে যাওয়া
    } catch (error) {
      return res
        .status(401)
        .json({ success: false, message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "Not authorized, no token provided" });
  }
};

module.exports = { protect };
