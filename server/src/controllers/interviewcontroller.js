const Groq = require("groq-sdk")
const Interview = require("../models/interview")

//initialize Groq
const groq = new Groq({
    apiKey: process.env.Groq_Api_Key
})

//System prompt=gives a prompt to groq and tells how to behave
const systemPrompt = (domain) => `
You are a senior technical interviewer conducting a mock interview for a ${domain} developer role.
Ask one clear, specific technical question at a time.
After the candidate answers, provide feedback and the next question.

Return ONLY the question, nothing else.
`.trim()

//start interview function
const startInterview = async (req, res) => {
    try {
        const { domain } = req.body
        if (!domain) {
            return res.status(400).json({ message: "Domani required" })
        }
        //generate first question using Groq 
        const completion = await groq.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "system",
                    content: systemPrompt(domain)
                },
                {
                    role: "user",
                    content: `Start the interview. Ask me the first ${domain} technical question. Only ask the question, no preamble.`
                }
            ],
            temperature: 0.7//controls how creative or predictable the AI's responses are.
        })

        //extract ai question
        const firstQuestion = completion.choices[0].message.content || "tell me about yourself and experience with "

        //save interview in  Monogose database
        const interview = await Interview.create({
            userId: req.user._id,
            domain,
            message: [
                {
                    role: "ai",
                    content: firstQuestion
                }
            ],
        })
        // Send response to frontend
        res.status(201).json({ sessionId: interview.id, question: firstQuestion })

    } catch (error) {
        console.error("error staring interview : ", error);
        res.status(500).json({ message: "Server error" })

    }
}