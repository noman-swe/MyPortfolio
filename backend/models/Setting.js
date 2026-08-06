const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      default: "Abdullah Al Noman",
    },
    title: {
      type: String,
      required: [true, "Professional title is required"],
      default: "Full Stack Web Developer (MERN Stack)",
    },
    aboutMe: {
      type: String,
      required: [true, "About me description is required"],
      default:
        "Passionate MERN stack developer dedicated to building high-performance web applications.",
    },
    email: {
      type: String,
      required: [true, "Contact email is required"],
      default: "a.a.noman.swe@gmail.com",
    },
    phone: {
      type: String,
      default: "",
    },
    address: {
      type: String,
      default: "Dhaka, Bangladesh",
    },
    resumeUrl: {
      type: String,
      default: "",
    },
    avatar: {
      url: {
        type: String,
        default: "https://via.placeholder.com/300x300?text=Profile+Image",
      },
      public_id: { type: String },
    },
    socialLinks: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      portfolio: { type: String, default: "" },
      facebook: { type: String, default: "" },
      leetcode: { type: String, default: "" },
      whatsapp: { type: String, default: "" },
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Setting", settingSchema);
