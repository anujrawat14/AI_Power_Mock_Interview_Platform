const express = require("express")
const { analyzeResume } = require("../controllers/resumeController")

const authMiddleware = require("../middleware/authMiddleware")

const route = express.Router()