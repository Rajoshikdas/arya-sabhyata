const mongoose = require('mongoose');

const studentPostSchema = new mongoose.Schema({
    name: { type: String, required: true },
    studentCode: { type: String, required: true },
    address: { type: String, required: true },
    course: { type: String, required: true },
    college: { type: String, required: true },
    photo: { type: String }, // URL or Base64
    duration: { type: String, required: true },
    year: { type: String, required: true },
    place: { type: String, required: true },
    company: { type: String, required: true },
    feedback: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
}, { timestamps: true });

module.exports = mongoose.model('StudentPost', studentPostSchema);
