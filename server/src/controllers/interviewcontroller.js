const Groq = require("groq-sdk")
const interview = require("../models/interview")

const groq = new Groq({
    apiKeys: process.env.Groq_Api_Key
})

//prompt

const systemPrompt = (domain) => `
You are a senior technical interviewer conducting a mock interview for a ${domain} developer role.
Ask one clear, specific technical question at a time.
After the candidate answers, provide feedback and the next question.

Return ONLY the question, nothing else.


`.trim()

//start interview

const startInterview = async (req, res) => {
    try {
        const domain = req.body
        if (!domain) {
            return res.status(400).json({ message: "Domani required" })
        }
        const completion = await groq.chat.completion.create({})
    } catch (error) {
        console.error("error staring interview : ", error);
        res.status(500).json({ message: "Server error" })

    }
}