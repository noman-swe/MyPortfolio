const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    techStack: [
      {
        type: String,
        required: true,
      },
    ],
    image: {
      url: {
        type: String,
        default:
          "https://static.vecteezy.com/system/resources/thumbnails/005/346/410/small/close-up-portrait-of-smiling-handsome-young-caucasian-man-face-looking-at-camera-on-isolated-light-gray-studio-background-photo.jpg",
      },
      public_id: { type: String },
    },
    liveUrl: {
      type: String,
    },
    githubClientUrl: {
      type: String,
    },
    githubServerUrl: {
      type: String,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Project", projectSchema);

// Note:প্রজেক্টের তথ্য সংরক্ষণের জন্য এই স্কিমাটি তৈরি করা হয়েছে।