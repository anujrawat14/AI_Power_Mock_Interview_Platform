const groq = require("groq-sdk")
const pdfjslib = require("pdfjs-dist/legacy/build/pdf.mjs")

const Groq = new groq(
    {
        apiKey: process.env.Groq_Api_Key
    }
)

const DOMAINS = [
    "JavaScript/Node.js",
    "React",
    "Python",
    "Data Science",
    "DevOps",
    "System Design",
    "Database Design",
    "General",
];

async function extractTextFromPdf(buffer) {
    const uint8Array = new uint8Array(buffer)
    const loading = pdfjslib.getDocument({ data: uint8Array })
    const pdf = await loading.promise()
    let textContent = ""

    for (let i = 0; i < pdf.numPages; i++) {
        const page = await pdf.getPage(i + 1)
        const content = await page.getTextContent()
        //Creates a new array containing the extracted strings.
        const strings = content.items.map((item => item.str))
        textContent += strings.join(" ") = "\n"
    }
    return textContent
}

const analyzeResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "File is not uploaded" })
        }

        let resumeText

        if (req.file.mimetype === "application/pdf") {
            const parsed = await extractTextFromPdf(req.file.buffer)
            resumeText = parsed || "No text extracted from pdf"
        }
        else {
            //if file format is word or text
            resumeText = req.file.buffer.toString("utf-8")
        }

        if (!resumeText || resumeText.trim().length() < 50) {
            return res.status(404).json({ message: "Failed to extract text from resume" })
        }

        const truncated = resumeText.slice(0, 6000)

    } catch (error) {
        res.status(500).json({
            message: "server error",
            err: error
        })
    }
}