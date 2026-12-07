
const Groq = require("groq-sdk")
const pdfjslib = require("pdfjs-dist/legacy/build/pdf.mjs")

// Create a Groq client using the API key from .env
const groq = new Groq({
    apiKey: process.env.Groq_Api_Key
})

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

// Extract text from all pages of the uploaded PDF
async function extractTextFromPdf(buffer) {

    // Convert buffer into Uint8Array because PDF.js expects this format
    const uint8Array = new Uint8Array(buffer)

    const loading = pdfjslib.getDocument({ data: uint8Array })
    const pdf = await loading.promise

    let textContent = ""

    // Loop through every page of the PDF
    for (let i = 0; i < pdf.numPages; i++) {

        const page = await pdf.getPage(i + 1)
        const content = await page.getTextContent()

        // Extract text strings from each page item
        const strings = content.items
            .filter(item => typeof item.str === "string")
            .map(item => item.str)

        // Combine extracted strings and add a newline after each page
        textContent += strings.join(" ") + "\n"
    }

    return textContent
}

const analyzeResume = async (req, res) => {
    try {

        // Check whether the user has uploaded a file
        if (!req.file) {
            return res.status(400).json({ message: "File is not uploaded" })
        }

        let resumeText

        // Extract text differently depending on the uploaded file type
        if (req.file.mimetype === "application/pdf") {

            const parsed = await extractTextFromPdf(req.file.buffer)
            resumeText = parsed || "No text extracted from pdf"
        }
        else {
            // Convert Word/text file buffer into a readable string
            resumeText = req.file.buffer.toString("utf-8")
        }

        // Check whether enough text was extracted for meaningful analysis
        if (!resumeText || resumeText.trim().length < 50) {
            return res.status(400).json({ message: "Failed to extract text from resume" })
        }

        // Limit resume text to 6000 characters to control prompt size
        const truncated = resumeText.slice(0, 6000)

        // Create instructions for the AI to analyze the resume
        const prompt = `
                You are an expert technical recruiter and career coach.
                Analyze the following resume and respond ONLY with a valid JSON object. No text outside JSON.

                Available interview domains: ${DOMAINS.join(", ")}

                Resume text:
                """
                ${truncated}
                """

                Respond with this exact JSON structure:
                {
                "summary": "2-3 sentence professional summary of the candidate",
                "experienceLevel": "Junior" | "Mid" | "Senior",
                "skillsDetected": ["skill1", "skill2", "skill3", ...],
                "strengths": ["strength1", "strength2", "strength3"],
                "recommendedDomains": [
                    {
                "label": "exact domain name from the available list",
                "reason": "one sentence why this domain fits them",
                "confidence": 85
                }
                ]
            }

                        Rules:
                        - experienceLevel must be exactly "Junior", "Mid", or "Senior"
                        - skillsDetected: list up to 12 actual skills found in the resume
                        - strengths: list 3 specific professional strengths
                        - recommendedDomains: recommend 3 domains ordered by best fit, confidence is 0-100
                        - domain label must exactly match one from the available domains list
                        - confidence scores should be realistic and different for each domain
        `.trim();

        // Send resume details and instructions to Groq AI
        const response = await groq.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 200
        })

        // Get the AI-generated response as a string
        const raw = response.choices[0].message.content || ""

        let analysis

        // Extract the JSON object from the AI response and convert it into a JavaScript object
        try {
            const jsonMatch = raw.match(/\{[\s\S]*\}/)
            analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : null

            // Handle cases where the AI does not return valid JSON
            if (!analysis) {
                return res.status(500).json({ message: "Invalid analysis response" })
            }

        } catch (error) {
            return res.status(500).json({ message: "Failed to parse analysis result", err: error.message });
        }

        // Keep only recommended domains that exist in our predefined DOMAINS list
        const validDomains = DOMAINS

        if (analysis && analysis.recommendedDomains) {
            analysis.recommendedDomains = analysis.recommendedDomains.filter(
                d => validDomains.includes(d.label)
            );
        }

        // Send the final resume analysis to the frontend
        res.json({ analysis })

    } catch (error) {
        console.error("Error analyzing resume:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

module.exports = { analyzeResume }
