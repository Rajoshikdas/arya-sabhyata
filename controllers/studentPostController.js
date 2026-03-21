const StudentPost = require('../models/StudentPost');

// @desc    Submit student feedback
// @route   POST /api/student-posts
exports.createPost = async (req, res) => {
    try {
        const post = await StudentPost.create(req.body);
        res.status(201).json({ success: true, data: post });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Get all posts (Admin)
// @route   GET /api/student-posts
exports.getPosts = async (req, res) => {
    try {
        const posts = await StudentPost.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: posts.length, data: posts });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Get approved posts (Public)
// @route   GET /api/student-posts/approved
exports.getApprovedPosts = async (req, res) => {
    try {
        const posts = await StudentPost.find({ status: 'Approved' }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: posts.length, data: posts });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// @desc    Update post status or data
// @route   PATCH /api/student-posts/:id
exports.updatePost = async (req, res) => {
    try {
        const post = await StudentPost.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );
        res.status(200).json({ success: true, data: post });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Admin Create pre-approved post
// @route   POST /api/student-posts/admin-create
exports.createAdminPost = async (req, res) => {
    try {
        const post = await StudentPost.create({ ...req.body, status: 'Approved' });
        res.status(201).json({ success: true, data: post });
    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};

// @desc    Delete post
// @route   DELETE /api/student-posts/:id
exports.deletePost = async (req, res) => {
    try {
        await StudentPost.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Post removed' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
