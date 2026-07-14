const Content = require('../models/Content');

// Utility function to truncate text
const truncateText = (text, charLimit = 200) => {
    if (typeof text !== 'string') return text;
    if (text.length <= charLimit) {
        return { text, isTruncated: false };
    }
    return {
        text: text.substring(0, charLimit) + '...',
        fullText: text,
        isTruncated: true
    };
};

// @desc    Get all website content
// @route   GET /api/content
exports.getAllContent = async (req, res) => {
    try {
        const content = await Content.find();
        
        // Process each content item to add truncation info
        const processedContent = content.map(item => {
            const processedItem = { ...item.toObject() };
            
            // If value is a long string, add truncation info
            if (typeof item.value === 'string' && item.value.length > 200) {
                processedItem.truncated = {
                    preview: item.value.substring(0, 200) + '...',
                    full: item.value,
                    hasMore: true
                };
            }
            
            return processedItem;
        });
        
        res.status(200).json({ success: true, data: processedContent });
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
