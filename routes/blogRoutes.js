const express = require('express');
const router = express.Router();
const { 
    getAllBlogs, 
    getActiveBlogs, 
    getBlogBySlug, 
    createBlog, 
    updateBlog, 
    deleteBlog 
} = require('../controllers/blogController');
const protect = require('../middleware/auth');

// Public routes
router.get('/active', getActiveBlogs);
router.get('/:slug', getBlogBySlug);

// Private Admin routes
router.get('/', protect, getAllBlogs);
router.post('/', protect, createBlog);
router.put('/:id', protect, updateBlog);
router.delete('/:id', protect, deleteBlog);

module.exports = router;
