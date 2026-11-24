const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema({
    role: { type: String },
    content: { type: String },
    timestamp: { type: Date }
})

const interviewSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId },
    domain: { type: String },
    store: { type: Number },
    duretaion: { type: Date }
})