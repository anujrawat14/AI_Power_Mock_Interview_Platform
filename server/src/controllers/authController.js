const User = require('../models/user')
const jwt = require("jsonwebtoken")

const signToken = (userId) =>
    jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

const register = async (req, res) => {
    try {
        const { userName, email, password } = req.body

        if (!userName || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(400).json({
                message: "Email already in use"
            })
        }

        const user = new User({ userName, email, password })
        const token = signToken(user._id.toString())
        await user.save()

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                userName: user.userName,
                email: user.email
            },
            token
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: "Server error"
        })
    }
}


const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            })
        }

        // Find user and include password
        const user = await User.findOne({ email }).select('+password')

        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            })
        }

        // Compare passwords
        const isMatch = await user.comparePassword(password)

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            })
        }
        //if matched
        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                userName: user.userName,
                email: user.email
            },
            token: signToken(user._id).toString()
        })

    } catch (error) {
        console.error("Login error:", error)
        return res.status(500).json({
            message: "Login failed"
        })
    }
}

// It fetches the currently authenticated user's details

const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password")

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        return res.status(200).json({
            user
        })

    } catch (error) {
        console.error(error)

        return res.status(500).json({
            message: "Server error"
        })
    }
}



module.exports = { register, login, getMe }