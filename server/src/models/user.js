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
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minLength: [8, "Password must be at least 8 characters"],
        select: false // Excludes password from query results by default
    },
    createdAt: {
        type: Date,
        default: Date.now,
        immutable: true // Prevents the creation date from being modified later
    }
})

//pre('save') is middleware run before saving a document
userSchema.pre('save', async function () {
    // Hash the password before saving if it has been modified
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
})

// Compare entered password with the stored hashed password
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password)

}

module.exports = mongoose.model("User", userSchema)