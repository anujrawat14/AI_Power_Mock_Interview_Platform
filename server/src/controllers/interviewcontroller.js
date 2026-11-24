const Groq = require("groq-sdk")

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