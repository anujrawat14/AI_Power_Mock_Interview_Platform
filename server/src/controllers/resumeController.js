const groq = require("groq-sdk")
const pdfjslib = require("pdfjs-dist/legacy/build/pdf.mjs")

const Groq = new groq(
    {
        apiKey: process.env.Groq_Api_Key
    }
)

async function extractTextFromPdf(params) {
    
}
