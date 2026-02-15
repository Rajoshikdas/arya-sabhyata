const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    // 1. Connect to Database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('📡 Connected to MongoDB...');

    // 2. Define Admin Data
    const adminData = {
      name: 'Palit Admin',
      email: 'admin@palit.edu.in',
      password: 'Milan@721166',
      role: 'admin'
    };

    // 3. Check if Admin already exists
    const existingAdmin = await User.findOne({ email: adminData.email });
    if (existingAdmin) {
      console.log('⚠️ Admin already exists with this email.');
      process.exit();
    }

    // 4. Save Admin
    const admin = new User(adminData);
    await admin.save();

    console.log('✅ Admin account created successfully!');
    console.log(`📧 Email: ${adminData.email}`);
    console.log(`🔑 Password: ${adminData.password}`);
    
    process.exit();
  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
    process.exit(1);
  }
};

createAdmin();