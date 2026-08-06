const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      unique: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Frontend', 'Backend', 'Tools', 'UI/UX', 'Other'],
      default: 'Frontend',
    },
    iconUrl: {
      type: String,
      default: '',
    },
    proficiency: {
      type: Number,
      min: [0, 'Proficiency cannot be less than 0'],
      max: [100, 'Proficiency cannot be more than 100'],
      default: 80,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Skill', skillSchema);

// enum: এটি একটি ভ্যালিডেটর যা নিশ্চিত করে যে category-এর মান কেবল নির্দিষ্ট ৫টি অপশনের একটি হতে পারবে। অন্য কিছু দিলে Mongoose validation error দেবে।

// unique: true: একই নামের স্কিল যাতে দুইবার ডাটাবেজে এন্ট্রি না হতে পারে (যেমন: duplicate "React" আটকাবে)।