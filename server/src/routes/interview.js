const express = require('express')
const { startInterview,
    submitAnswer,
    getInterviews,
    getInterview
} = require('../controllers/interviewController')
const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()

router.use(authMiddleware)// all routes require auth

router.post('/start', startInterview)
router.post('/submit-answer', submitAnswer)
router.get('/:id', getInterview)
router.get('/', getInterviews)

module.exports = router;