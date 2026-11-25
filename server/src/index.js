
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const connectDB = require('./config/db')
const authRoutes = require("./routes/auth")
const interviewRoutes = require('./routes/interview')


require('dotenv').config()


connectDB()
const app = express()

app.use('/auth', authRoutes)
// middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


const PORT = process.env.PORT

//HOME route
app.get("/", (req, res) => {
    res.send("Backend is running")
})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})