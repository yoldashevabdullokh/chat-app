const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB ulangan (MongoDB connected)');
    } catch (error) {
        console.error('MongoDB ulanishida xatolik (MongoDB connection error):', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
