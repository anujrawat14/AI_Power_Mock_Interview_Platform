const express = require("express")
const multer = require("multer")
const { analyzeResume } = require("../controllers/resumeController")

const authMiddleware = require("../middleware/authMiddleware")

const route = express.Router()

const upload = multer({})