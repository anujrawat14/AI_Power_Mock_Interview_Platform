
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

require('dotenv').config()

const authRoutes = require("./routes/auth")
const interviewRoutes = require('./routes/interview')
const resumeRoutes = require("./routes/resume")

// Connect MongoDB
// const startServer = async () => {
//     try {
//         await connectDB()

//         app.listen(PORT, () => {
//             console.log(`Server is running on port ${PORT}`)
//         })
//     } catch (error) {
//         console.error("Failed to start server:", error.message)
//         process.exit(1)
//     }
// }

// startServer()
connectDB()

const app = express()

app.use(
    cors({
        origin: "*"
    })
)

// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


//Routes
app.use('/api/auth', authRoutes)
app.use('/api/interviews', interviewRoutes)
app.use('/api/resume', resumeRoutes)


const PORT = process.env.PORT || 5000

//HOME route
app.get("/", (req, res) => {
    res.send("Backend is running")
})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})