const express = require('express')
const { startInterview, submitAnswer, getInterviews, getInterview } = require('../controllers/interviewcontroller')
const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()

router.use(authMiddleware)

router.post('/start', startInterview)
router.post('/submit', submitAnswer)
router.get('/:id', getInterview)
router.get('/', getInterviews)