const express = require('express')
const { startInterview, submitAnswer, getInterviews, getInterview } = require('../controllers/interviewcontroller')
const authMiddleware = require('../middlware/authMiddleware')

const router = express.Router()

router.use(authMiddleware)// all routes require auth

router.post('/start', startInterview)
router.post('/submit', submitAnswer)
router.get('/:id', getInterview)
router.get('/', getInterviews)

module.exports = router