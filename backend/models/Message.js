const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email address',
      ],
    },
    subject: {
      type: String,
      default: 'No Subject',
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Message text is required'],
    },
    read: {
      type: Boolean,
      default: false, // ডিফল্টভাবে নতুন মেসেজ Unread (false) থাকবে
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Message', messageSchema);