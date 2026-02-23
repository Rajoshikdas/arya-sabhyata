const express = require('express');
const router = express.Router();
const {
    createCollege,
    getColleges,
    getActiveColleges,
    updateCollege,
    deleteCollege,
} = require('../controllers/collegeController');
const protect = require('../middleware/auth');

// Public route - get active colleges for dropdown
router.get('/active', getActiveColleges);

// Protected admin routes
router.get('/', protect, getColleges);
router.post('/', protect, createCollege);
router.put('/:id', protect, updateCollege);
router.delete('/:id', protect, deleteCollege);

module.exports = router;
