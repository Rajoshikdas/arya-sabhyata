const express = require('express');
const router = express.Router();
const { getAllContent, updateContent, batchUpdateContent } = require('../controllers/contentController');
const protect = require('../middleware/auth');

// Public route to fetch website content
router.get('/', getAllContent);

// Protected admin routes
router.patch('/:key', protect, updateContent);
router.post('/batch', protect, batchUpdateContent);

module.exports = router;
