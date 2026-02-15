const Content = require('../models/Content');

// @desc    Get all website content
// @route   GET /api/content
exports.getAllContent = async (req, res) => {
    try {
        const content = await Content.find();
        res.status(200).json({ success: true, data: content });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Update specific content by key
// @route   PATCH /api/content/:key
exports.updateContent = async (req, res) => {
    try {
        const { value } = req.body;
        let content = await Content.findOneAndUpdate(
            { key: req.params.key },
            { value },
            { new: true, upsert: true }
        );
        res.status(200).json({ success: true, data: content });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Batch update content
// @route   POST /api/content/batch
exports.batchUpdateContent = async (req, res) => {
    try {
        const { updates } = req.body; // Array of { key, value, section }
        const results = await Promise.all(updates.map(async (u) => {
            return await Content.findOneAndUpdate(
                { key: u.key },
                { value: u.value, section: u.section },
                { new: true, upsert: true }
            );
        }));
        res.status(200).json({ success: true, data: results });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};
