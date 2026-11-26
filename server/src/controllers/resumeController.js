const groq = require("groq-sdk")
const pdfjslib = require("pdfjs-dist/legacy/build/pdf.mjs")

const Groq = new groq(
    {
        apiKey: process.env.Groq_Api_Key
    }
)

async function extractTextFromPdf(buffer) {
    const uint8Array = new uint8Array(buffer)
    const loading = pdfjslib.getDocument({ data: uint8Array })
    const pdf = loading.promise()
    let textContent = ""

    for (let i = 0; i < pdf.numPages; i++) {
        const page = await pdf.getPage()
        const content = await page.getTextContent()
        const strings = content.items.map((item => item.str))
        textContent += strings.join(" ") = "\n"
    }
    return textContent
}
