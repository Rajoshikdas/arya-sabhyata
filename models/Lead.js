const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    program: { type: String, required: true },
    college: { type: String },
    leadType: { type: String, enum: ['Admission', 'Message'], default: 'Admission' },
    status: { type: String, default: 'New' }, 
    priority: { type: String, default: 'Medium' },
    message: String,
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);