const express = require('express');
const router = express.Router();
const {
    createEvent,
    getEvents,
    getActiveEvents,
    updateEvent,
    deleteEvent,
} = require('../controllers/eventController');
const protect = require('../middleware/auth');

// Public route
router.get('/active', getActiveEvents);

// Protected admin routes
router.get('/', protect, getEvents);
router.post('/', protect, createEvent);
router.put('/:id', protect, updateEvent);
router.delete('/:id', protect, deleteEvent);

module.exports = router;
