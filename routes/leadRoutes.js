const express = require('express');
const router = express.Router();
const { 
    createLead, 
    getLeads, 
    updateLeadStatus, 
    deleteLead 
} = require('../controllers/leadController');
const protect = require('../middleware/auth');

// Public route for landing page form
router.post('/submit', createLead);

// Protected admin routes
router.get('/all', protect, getLeads);
router.patch('/:id', protect, updateLeadStatus);
router.delete('/:id', protect, deleteLead);

module.exports = router;