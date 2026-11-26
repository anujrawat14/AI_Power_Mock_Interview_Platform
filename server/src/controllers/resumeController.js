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
