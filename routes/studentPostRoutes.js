const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

// Multer Config for Student Photos
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/students/'),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

const { 
    createPost, 
    getPosts, 
    getApprovedPosts,
    updatePost, 
    createAdminPost,
    deletePost 
} = require('../controllers/studentPostController');
const protect = require('../middleware/auth');

// Public routes for student desk
router.post('/submit', createPost);
router.get('/approved', getApprovedPosts);
router.post('/upload', upload.single('photo'), (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No file' });
    const url = `/${req.file.path.replace(/\\/g, '/')}`;
    res.json({ success: true, url });
});

// Protected admin routes
router.get('/all', protect, getPosts);
router.post('/admin-create', protect, createAdminPost);
router.patch('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);

module.exports = router;
