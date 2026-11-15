
const mongoose = require("mongoose");

require("dotenv").config();

// Async function to connect backend to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(
            process.env.MONGO_URL || 'mongodb://127.0.0.1/mydatabase'
        );

        console.log("MongoDB connected");

    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};

module.exports = connectDB;
