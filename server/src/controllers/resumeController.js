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

        //pdf type
        if (req.file.mimetype === "application/pdf") {
            const parsed = await extractTextFromPdf(req.file.buffer)
            resumeText = parsed || "No text extracted from pdf"
        }
        else {
            //if file format is word or text other than pdf
            resumeText = req.file.buffer.toString("utf-8")
        }

        if (!resumeText || resumeText.trim().length < 50) {
            return res.status(404).json({ message: "Failed to extract text from resume" })
        }

        const truncated = resumeText.slice(0, 6000)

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
                    confidence": 85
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

        const response = Groq.chat.completions.create({
            model: "openai/gpt-oss-120b",
            message: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 200
        })

        const raw = response.choices[0].message.content || {}

        let analysis

        //convert ai response to json
        try {
            const jsonMatch = raw.match(/\{[\s\S]*\}/)
            analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : null
        } catch (error) {
            return res.status(500).json({ message: "Failed to parse analysis result", err: error });
        }

        //it takes only the domain that are given in DOMAINS list
        const validDomains = DOMAINS

        if (analysis && analysis.recommendedDomains) {
            analysis.recommendedDomains = analysis.recommendedDomains.filter(d => validDomains.includes(d.label));
        }
        res.json({ analysis })
    } catch (error) {
        console.error("Error analyzing resume:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

module.exports = { analyzeResume }