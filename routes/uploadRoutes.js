const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const protect = require('../middleware/auth');

// Storage Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: function (req, file, cb) {
    const filetypes = /jpeg|jpg|png|mp4|webm|ogg|pdf/;
    const allowedMimes = /image\/(jpeg|jpg|png)|video\/(mp4|webm|ogg)|application\/pdf/;
    const mimetype = allowedMimes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error("Error: File upload only supports images, videos, and PDFs"));
  }
});

// @route   POST api/upload
// @desc    Upload file
// @access  Private (Admin)
router.post('/', protect, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  
  // Return the path that can be used by the frontend
  const filePath = `/${req.file.path.replace(/\\/g, '/')}`;
  res.json({
    message: 'File uploaded successfully',
    url: filePath
  });
});

module.exports = router;
