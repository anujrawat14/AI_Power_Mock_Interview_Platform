const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema({

    role: { type: String, enum: ["ai", "user"], required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },

})

const interviewSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId },
    domain: { type: String },
    store: { type: Number },
    duration: { type: Number },
    questionsAnswers: { type: Number },
    message: [messageSchema],
    feedback: { type: String },
    isComplete: { type: Boolean },
    createdAt: { type: Date }
})

module.exports = mongoose.model('Interview', interviewSchema)