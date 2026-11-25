const express = require('express')
const { startInterview, submitAnswer, getInterviews, getInterview } = require('../controllers/interviewcontroller')
const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()

router.use(protect)

router.post('/start', startInterview)