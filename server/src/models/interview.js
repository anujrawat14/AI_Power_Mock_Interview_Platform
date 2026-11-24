const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema({
    role: { type: String },
    content: { type: String },
    timestamp: { type: Date }
})      