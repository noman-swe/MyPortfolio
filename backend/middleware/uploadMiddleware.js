const multer = require('multer');
const path = require('path');

// Memory storage: ফাইল লোকাল ডিস্কে সেভ না হয়ে মেমোরিতে (buffer) থাকবে
const storage = multer.memoryStorage();

// File filter: কেবল ইমেজ ফাইল গ্রহণ করা হবে
const fileFilter = (req, file, cb) => {
  const filetypes = /jpeg|jpg|png|webp/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files (jpg, jpeg, png, webp) are allowed!'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // Max file size: 5MB
});

module.exports = upload;