const groq = require("groq-sdk")
const Groq = new groq(
    {
        apiKey: process.env.Groq_Api_Key
    }
)