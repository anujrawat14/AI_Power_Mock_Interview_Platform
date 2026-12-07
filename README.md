# live Link :- https://ai-power-mock-interview-platform.vercel.app/

# 🤖 AI-Powered Mock Interview Platform

An intelligent web-based platform designed to help students and job seekers prepare for technical interviews through AI-generated questions, automated answer evaluation, personalized feedback, and resume analysis.

The platform combines modern full-stack web technologies with AI capabilities to provide an interactive interview preparation experience.

---

## 📌 Project Overview

Preparing for technical interviews can be challenging due to limited access to experienced interviewers, insufficient practice opportunities, and a lack of personalized feedback.

The **AI-Powered Mock Interview Platform** aims to address these challenges by providing an AI-assisted environment where users can practise technical interviews, evaluate their answers, and identify areas for improvement.

---

## ✨ Features

- **User Authentication:** Secure registration and login using JWT and bcryptjs.
- **AI Question Generation:** Generate technical interview questions using AI.
- **Domain-Based Interviews:** Practise interviews based on selected technical domains.
- **Answer Evaluation:** Submit answers and receive AI-assisted evaluation.
- **Performance Feedback:** Get scores and suggestions for improvement.
- **Resume Analysis:** Upload resumes for text extraction and AI-assisted analysis.
- **Interview History:** Access previously completed interview sessions.
- **Dashboard:** View interview records and performance information.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js 16, React, TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| AI Integration | Groq API |
| AI Model | openai/gpt-oss-120b |
| Authentication | JWT, bcryptjs |
| HTTP Client | Axios |
| File Upload | Multer |
| Resume Processing | pdfjs-dist |

---

## 🏗️ Project Architecture

```text
                 USER
                   |
                   v
            NEXT.JS FRONTEND
                   |
                   v
             EXPRESS SERVER
                   |
          +--------+--------+
          |                 |
          v                 v
       GROQ API         MONGODB ATLAS
          |                 |
          v                 v
    AI QUESTION          USER DATA
    GENERATION           INTERVIEWS
    ANSWER EVALUATION    FEEDBACK
          |
          v
       RESPONSE
          |
          v
     FRONTEND UI
```

---

## 📂 Project Structure

```text
AI_Power_Mock_Interview_Platform/
│
├── client/
│   ├── app/
│   ├── components/
│   ├── context/
│   ├── lib/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.js
│   │
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- MongoDB Atlas account
- Groq API key

### 2. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd AI_Power_Mock_Interview_Platform
```

### 3. Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

Replace the placeholder values with your own credentials. Check the actual environment variable names in your source code before configuring them.

Start the backend development server:

```bash
npm run dev
```

The backend should run at:

```text
http://localhost:5000
```

### 4. Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

---

## 🔑 Environment Variables

Never upload actual API keys, database credentials, or JWT secrets to GitHub.

Create your own environment files locally using the examples above.

Recommended `.gitignore` entries:

```gitignore
node_modules/
.next/
.env
.env.local
.env.*
!.env.example
dist/
build/
```

---

## 🤖 AI Integration

The platform integrates the Groq API using the `openai/gpt-oss-120b` model.

AI capabilities include:

- Technical interview question generation.
- Answer evaluation.
- Feedback generation.
- Identification of improvement areas.
- Resume content analysis.

---

## 🔮 Future Scope

Possible future enhancements include:

- Voice-based interview simulation.
- Speech recognition and communication analysis.
- Adaptive interview difficulty.
- Advanced performance analytics.
- Additional technical interview domains.
- Job portal integration.

---

## 🎯 Project Objective

The primary objective is to make technical interview preparation more accessible and interactive through AI-assisted question generation, answer evaluation, resume analysis, and performance tracking.

---

## 👨‍💻 Author

**Anuj Singh**

B.Tech – Computer Science & Engineering

Dr. A.P.J. Abdul Kalam Government Institute of Technology, Tanakpur.

---

## 📄 License

This project is developed for academic purposes.
