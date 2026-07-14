const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db'); // Import DB connection
require('dotenv').config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Static folder for uploads - with explicit CORS for cross-origin image requests
app.use('/uploads', (req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
}, express.static(path.join(__dirname, 'uploads')));

// Routes
app.get('/', (req, res) => {
    res.send('Arya Sabhyata API is running...');
});

// Use the separate routes file for Leads
app.use('/api/leads', require('./routes/leadRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/content', require('./routes/contentRoutes'));
app.use('/api/upload', require('./routes/uploadRoutes'));
app.use('/api/colleges', require('./routes/collegeRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/student-posts', require('./routes/studentPostRoutes'));
app.use('/api/notices', require('./routes/noticeRoutes'));
app.use('/api/blogs', require('./routes/blogRoutes'));

// Port Setup
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});