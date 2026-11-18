const express = require('express')
const { login, register, getMe } = require('../controllers/authController')
const authMiddleware = require('../middleware/authMiddleware')

const route = express.Router()

route.post('/register', register)
route.post('/login', login)

// authMiddleware = Protect the /me route by verifying the user's JWT token
route.get('/me', getMe)
// route.get('/me', authMiddleware, getMe)


module.exports = route