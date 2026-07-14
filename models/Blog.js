const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    author: {
        type: String,
        default: 'Admin'
    },
    date: {
        type: String,
        default: () => new Date().toLocaleDateString('en-GB')
    },
    excerpt: {
        type: String,
        required: true
    },
    content: {
        type: String, // Full HTML or Markdown content
        required: true
    },
    image: {
        type: String, // Hero image for the blog
        default: ''
    },
    category: {
        type: String,
        default: 'Campus News'
    },
    active: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Blog', BlogSchema);
