const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    role: {
      type: String,
      required: [true, "Role/Designation is required"],
      trim: true,
    },
    location: {
      type: String,
      default: "",
    },
    startDate: {
      type: String,
      required: [true, "Start date is required"], // Example: "Jan 2023" or "2023-01"
    },
    endDate: {
      type: String,
      default: "Present",
    },
    isCurrent: {
      type: Boolean,
      default: false,
    },
    description: [
      {
        type: String, // বুলেট পয়েন্ট হিসেবে দায়িত্ব পালনের তথ্যগুলো রাখতে অ্যারে ব্যবহার করা হয়েছে
      },
    ],
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Experience", experienceSchema);
