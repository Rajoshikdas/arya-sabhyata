const College = require('../models/College');

// @desc    Create a new college
// @route   POST /api/colleges
exports.createCollege = async (req, res) => {
    try {
        const college = await College.create(req.body);
        res.status(201).json({ success: true, data: college });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Get all colleges
// @route   GET /api/colleges
exports.getColleges = async (req, res) => {
    try {
        const colleges = await College.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: colleges.length, data: colleges });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get only active colleges (public)
// @route   GET /api/colleges/active
exports.getActiveColleges = async (req, res) => {
    try {
        const colleges = await College.find({ isActive: true }).sort({ name: 1 });
        res.status(200).json({ success: true, count: colleges.length, data: colleges });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Update a college
// @route   PUT /api/colleges/:id
exports.updateCollege = async (req, res) => {
    try {
        const college = await College.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!college) {
            return res.status(404).json({ success: false, message: 'College not found' });
        }

        res.status(200).json({ success: true, data: college });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Delete a college
// @route   DELETE /api/colleges/:id
exports.deleteCollege = async (req, res) => {
    try {
        const college = await College.findByIdAndDelete(req.params.id);

        if (!college) {
            return res.status(404).json({ success: false, message: 'College not found' });
        }

        res.status(200).json({ success: true, message: 'College removed' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
