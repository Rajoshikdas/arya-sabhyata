const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['College', 'School', 'Institute', 'University'], default: 'College' },
    programs: [{ type: String }],
    isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('College', collegeSchema);
