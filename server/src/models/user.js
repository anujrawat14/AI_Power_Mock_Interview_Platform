const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true, "User name is required"],
        unique: true,
        trim: true,
        minLength: [3, "User name must be at least 3 characters"],
        maxLength: [20, "User name cannot exceed 20 characters"]
    },
})