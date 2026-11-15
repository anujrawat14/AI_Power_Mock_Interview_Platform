# AI-Powered Mock Interview Platform

## Setting Up Dependencies

### Step 1 – Create Client (Frontend)

Open your project folder in VS Code terminal.

```bash
npx create-next-app@latest client
```

### Step 2 – Create Server (Backend)

```bash
mkdir server
cd server
npm init -y
```

### Step 3 – Install Server Dependencies

```bash
npm install bcryptjs cors dotenv express groq-sdk jsonwebtoken mongoose multer pdf-parse pdfjs-dist
```

### What Each Library Does

| Package | Purpose |
|---|---|
| `bcryptjs` | Password hashing |
| `cors` | Frontend-backend communication |
| `dotenv` | Environment variables |
| `express` | Backend framework |
| `groq-sdk` | Groq AI integration |
| `jsonwebtoken` | Authentication using JWT |
| `mongoose` | MongoDB object modeling |
| `multer` | File uploads |
| `pdf-parse` | Extract text from PDFs |
| `pdfjs-dist` | PDF processing and parsing |

### Step 4 – Install Development Dependency

```bash
npm install -D nodemon
```

`nodemon` automatically restarts the backend server when code changes are detected.