const express = require("express")
const multer = require("multer")
const { analyzeResume } = require("../controllers/resumeController")

const authMiddleware = require("../middleware/authMiddleware")

const route = express.Router()

// multer is node.js middleware used to handle file uploads in Express.
const upload = multer({
    //ram main temporary store
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },//5 mb limit
    //cb=callback used to accept or reject the file.
    fileFilter: (req, file, cb) => {
        const allowedTypes = ["application/pdf", "text/plain", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]
        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true)//accepts file
        }
        else {
            cb(new Error("Invalid file type"), false)
            //reject file and report error
        }
    }
})

route.post("/analyze", authMiddleware, upload.single("resume"), analyzeResume)

module.exports=route