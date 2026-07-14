const Notice = require('../models/Notice');

// Get all notices
exports.getAllNotices = async (req, res) => {
    try {
        const notices = await Notice.find().sort({ date: -1 });
        res.status(200).json({ success: true, count: notices.length, data: notices });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Get active notices
exports.getActiveNotices = async (req, res) => {
    try {
        const notices = await Notice.find({ isActive: true }).sort({ date: -1 });
        res.status(200).json({ success: true, count: notices.length, data: notices });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Create a notice
exports.createNotice = async (req, res) => {
    try {
        const notice = await Notice.create(req.body);
        res.status(201).json({ success: true, data: notice });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// Update a notice
exports.updateNotice = async (req, res) => {
    try {
        const notice = await Notice.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!notice) return res.status(404).json({ success: false, error: 'Notice not found' });
        res.status(200).json({ success: true, data: notice });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// Delete a notice
exports.deleteNotice = async (req, res) => {
    try {
        const notice = await Notice.findByIdAndDelete(req.params.id);
        if (!notice) return res.status(404).json({ success: false, error: 'Notice not found' });
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
