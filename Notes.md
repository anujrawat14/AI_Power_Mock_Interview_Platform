# AI-Powered Mock Interview Platform

## Setting Up Dependencies

### Step 1 – Create Client (Frontend)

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

| Package        | Purpose                                |
| -------------- | -------------------------------------- |
| `bcryptjs`     | Hash and compare passwords             |
| `cors`         | Allow frontend-backend communication   |
| `dotenv`       | Load environment variables from `.env` |
| `express`      | Backend framework for APIs and routes  |
| `groq-sdk`     | Integrate Groq AI models               |
| `jsonwebtoken` | Generate and verify JWT tokens         |
| `mongoose`     | MongoDB object modeling                |
| `multer`       | Handle file uploads                    |
| `pdf-parse`    | Extract text from PDFs                 |
| `pdfjs-dist`   | PDF processing and parsing             |

### Step 4 – Install Development Dependency

```bash
npm install -D nodemon
```

`nodemon` automatically restarts the backend server whenever code changes are detected.

Backend scripts in `package.json`:

```json
"scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js"
}
```

Run development server:

```bash
npm run dev
```

---

## Backend Development

### Step 5 – MongoDB Connection

**File:** `src/config/db.js`

- Import `mongoose` to connect Node.js with MongoDB.
- Use `dotenv.config()` to load environment variables.
- Store MongoDB connection string in `.env` as `MONGO_URL`.
- Create an asynchronous `connectDB()` function.

**Important concepts:**

| Method               | Purpose                                   |
| -------------------- | ----------------------------------------- |
| `mongoose.connect()` | Establish connection with MongoDB         |
| `async/await`        | Handle asynchronous database operations   |
| `try-catch`          | Handle connection errors                  |
| `process.exit(1)`    | Terminate application if connection fails |

**Connection flow:**

1. `connectDB()` attempts to connect to MongoDB Atlas.
2. If successful, display `MongoDB connected`.
3. If connection fails, catch the error and terminate the application.

**Important:** Start Express only after MongoDB connects successfully.

```javascript
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })
})
```

### Step 6 – User Model & Schema

**File:** `src/models/user.js`

A Mongoose Schema defines the structure and validation rules for user documents stored in MongoDB.

**User Schema Fields:**

| Field       | Important Properties                                |
| ----------- | --------------------------------------------------- |
| `userName`  | Required, unique, trim, minLength, maxLength        |
| `email`     | Required, unique, lowercase, trim, regex validation |
| `password`  | Required, minimum 8 characters, `select: false`     |
| `createdAt` | Default: `Date.now`, immutable                      |

**Password Security:**

1. **`pre('save')` middleware:** Executes before saving a document.
2. **`isModified('password')`:** Checks whether the password has changed.
3. **`bcrypt.hash(password, 10)`:** Hashes the password before storing it.
4. **`select: false`:** Excludes password from query results by default.
5. **`comparePassword()`:** Custom instance method that uses `bcrypt.compare()` to verify login passwords.

### Step 7 – Authentication Controllers

**File:** `src/controllers/authController.js`

Controllers contain the actual logic for handling authentication requests.

**1. Register**

- Extract `userName`, `email`, and `password` from `req.body`.
- Check whether all required fields are provided.
- Check whether the email already exists.
- Create a new User document.
- Call `user.save()`.
- Password is automatically hashed by the `pre('save')` middleware.
- Return successful registration response.

**2. Login**

- Extract `email` and `password` from `req.body`.
- Find the user using `User.findOne({ email })`.
- Use `.select('+password')` to explicitly retrieve the hidden password.
- Check whether the user exists.
- Use `comparePassword()` to verify the entered password.
- Return successful login response if credentials match.

**3. Get Me**

- Retrieve the user ID from `req.user.id`.
- Find the user using `User.findById()`.
- Exclude password using `.select('-password')`.
- Return the authenticated user's details.

### Step 8 – Authentication Routes

**File:** `src/routes/authRoutes.js`

Routes connect incoming HTTP requests to their respective controller methods.

| HTTP Method | Endpoint             | Controller | Purpose               |
| ----------- | -------------------- | ---------- | --------------------- |
| POST        | `/api/auth/register` | `register` | Register a new user   |
| POST        | `/api/auth/login`    | `login`    | Authenticate user     |
| GET         | `/api/auth/me`       | `getMe`    | Retrieve current user |


### Step 9 – JWT Authentication Middleware

**File:** `src/middleware/authMiddleware.js`

The authentication middleware protects routes that require a logged-in user.

**How it works:**

1. Reads the JWT token from the request's `Authorization` header.
2. Extracts the token from the `Bearer TOKEN` format.
3. Uses `jwt.verify()` with `JWT_SECRET` to validate the token.
4. Extracts the user ID from the verified token and attaches it to `req.userId`.
5. Calls `next()` to allow access to the protected controller.

If the token is missing or invalid, the middleware returns a `401 Unauthorized` response.

**Protecting Routes:**

```javascript
route.get('/me', authProtected, getMe)
```

The middleware runs before `getMe`, ensuring that only authenticated requests can access the current user's details.


### Step 10. Frontend – Navbar

**Component:** `Navbar.tsx`

The Navbar provides navigation and authentication-related actions throughout the application.

### Main Features

- **Logo:** Displays MockInterview branding.
- **Navigation Links:** Shows different links depending on login status.
- **Authentication Controls:** Displays Login and Get Started for logged-out users; user information and Logout for logged-in users.
- **Responsive Design:** Desktop navigation and mobile hamburger menu.
- **Active Route:** Highlights the current page.
- **Scroll Effect:** Changes navbar background and appearance when scrolling.



## Step 11 . Frontend – Login Page

**Component:** `app/login/page.tsx`

The Login page allows existing users to access their accounts using email and password.

### Main Features

- Email and password inputs.
- Controlled form using React state.
- Input validation using HTML `required`.
- Loading state for login requests.
- Error message display.
- Link to the Register page.

### Important Concepts

| Concept            | Purpose                                    |
| ------------------ | ------------------------------------------ |
| `useState()`       | Stores form data, loading and error states |
| `handleChange()`   | Updates form data when inputs change       |
| `handleSubmit()`   | Handles form submission                    |
| `preventDefault()` | Prevents default page reload               |
| `useAuth()`        | Provides login functionality               |
| shadcn/ui `Input`  | Reusable input fields                      |
| shadcn/ui `Card`   | Login form container                       |
| shadcn/ui `Button` | Login button                               |
| Next.js `Link`     | Navigates to Register page                 |


## Step 12. Frontend – Register Page

**Component:** `app/register/page.tsx`

The Register page allows new users to create an account using their username, email and password.

### Main Features

- Username, email and password inputs.
- Controlled form using React state.
- Input validation using HTML `required`.
- Loading state during registration.
- Error message display.
- Link to the Login page.

### Important Concepts

| Concept            | Purpose                                    |
| ------------------ | ------------------------------------------ |
| `useState()`       | Stores form data, loading and error states |
| `handleChange()`   | Updates the corresponding input field      |
| `handleSubmit()`   | Handles registration form submission       |
| `preventDefault()` | Prevents default page reload               |
| `useAuth()`        | Provides registration functionality        |
| shadcn/ui `Input`  | Reusable input fields                      |
| shadcn/ui `Card`   | Registration form container                |
| shadcn/ui `Button` | Registration button                        |
| Next.js `Link`     | Navigates to Login page                    |



The frontend communicates with the backend through HTTP requests.

```text
       Next.js Frontend
              |
              v
       User Interaction
              |
              v
       Form Submission
              |
              v
       useAuth Hook
              |
              v
       Express Backend
              |
              v
       Auth Controller
              |
              v
         User Model
              |
              v
          MongoDB
              |
              v
        JSON Response
              |
              v
       Update Frontend
```

**Important:** `useAuth()` will act as the connection between the frontend authentication pages and backend authentication APIs. It has not been implemented yet.


## Step 12. Frontend – Axios Instance

**File:** `lib/axios.ts`

Created a centralized Axios instance to handle communication between the frontend and backend.

### Main Features

- Configured base URL using `NEXT_PUBLIC_API_URL`.
- Set default `Content-Type: application/json`.
- Set request timeout to 15 seconds.
- Request interceptor automatically attaches JWT token from Local Storage.
- Sends token using `Authorization: Bearer <token>`.
- Response interceptor handles `401 Unauthorized` errors.
- Clears stale authentication data and redirects to the Login page.

## Step 13. Frontend – Auth Context

**File:** `context/AuthContext.tsx`

Created a global Auth Context to manage authentication state across the application.

### Main Features

- Created `AuthContext` using React Context API.
- Created `AuthProvider` to share authentication data with child components.
- Managed user, token and loading state using `useState`.
- Used `useEffect` to restore authentication data from Local Storage on initial load.
- Implemented login using `/api/auth/login`.
- Implemented registration using `/api/auth/register`.
- Stored JWT token and user information in Local Storage.
- Implemented logout to clear authentication data.
- Implemented `refreshUser()` using `/api/auth/me`.
- Used `useCallback` to memoize authentication functions.
- Used `useMemo` to optimize the context value.
- Used Next.js router for navigation after authentication.


## Step 14. Backend – Interview Schema

**File:** `server/src/models/interview.js`

The Interview Schema stores the details of each mock interview conducted by a user, including the interview domain, score, duration, questions answered, conversation messages, feedback, and completion status.

### 1. Message Schema

A separate schema is created to store individual messages exchanged during an interview.

| Field       | Description                                                                 |
| ----------- | --------------------------------------------------------------------------- |
| `role`      | Identifies who sent the message (`ai` or `user`).                           |
| `content`   | Stores the actual message or question.                                      |
| `timestamp` | Stores when the message was created. Defaults to the current date and time. |

- `enum: ["ai", "user"]` restricts the role to these two values.
- `required: true` makes the field mandatory.

### 2. Interview Schema

| Field               | Description                                                          |
| ------------------- | -------------------------------------------------------------------- |
| `userId`            | References the User document using ObjectId.                         |
| `domain`            | Stores the interview domain (Python, Java, MERN, etc.).              |
| `score`             | Stores the interview score. Default: `0`.                            |
| `duration`          | Stores interview duration in minutes. Default: `0`.                  |
| `questionsAnswered` | Stores the number of questions answered. Default: `0`.               |
| `messages`          | Stores all AI and user messages using an array of message documents. |
| `feedback`          | Stores AI-generated interview feedback. Default: empty string.       |
| `isComplete`        | Indicates whether the interview is completed. Default: `false`.      |
| `createdAt`         | Stores the interview creation date. Default: current date and time.  |

### 3. Important Concepts

- **ObjectId:** Stores the unique ID of the user who owns the interview.
- **ref: "User":** Creates a reference to the User model, allowing user details to be retrieved using `.populate()`.
- **Nested Schema:** `messages` uses the Message Schema to store multiple conversation messages inside one interview document.
- **Default Values:** Automatically assign values when fields are not provided.
- **enum:** Restricts a field to predefined values.

### 4. Model Export

```js
module.exports = mongoose.model('Interview', interviewSchema)
```

Creates and exports the Interview model, which is used to perform database operations such as creating, finding, updating, and deleting interview records.



## Step 15. Backend – Interview Controller

**File:** `server/src/controllers/interviewController.js`

The Interview Controller handles the main interview operations. It communicates with the Groq API to generate questions, evaluate answers, calculate scores, and uses the Interview model to store and retrieve interview data.

### 1. Initialize Groq

```js
const Groq = require("groq-sdk")
const Interview = require("../models/interview")

const groq = new Groq({
    apiKey: process.env.Groq_Api_Key
})
```

- Imports the Groq SDK and Interview model.
- Initializes Groq using the API key stored in `.env`.

### 2. System Prompt

**Function:** `systemPrompt(domain)`

- Defines the AI's role as a senior technical interviewer.
- Sets instructions to ask one technical question at a time.
- Makes the questions relevant to the selected domain.
- Uses `.trim()` to remove unnecessary whitespace.

### 3. Start Interview

**Function:** `startInterview(req, res)`

**Purpose:** Starts a new mock interview by generating the first question.

**Flow:**
1. Receives the interview domain from `req.body`.
2. Validates whether the domain is provided.
3. Sends the system prompt and first-question instruction to Groq.
4. Extracts the first question from the Groq response.
5. Creates a new Interview document in MongoDB.
6. Stores the user ID, domain, and first AI question.
7. Sends the session ID and first question to the frontend.

**Response:**
```js
{
    sessionId: interview.id,
    question: firstQuestion
}
```

### 4. Submit Answer

**Function:** `submitAnswer(req, res)`

**Purpose:** Evaluates the candidate's answer, generates the next question, and completes the interview when the question limit is reached.

**Flow:**
1. Receives `sessionId`, `answer`, `domain`, and `questionAnswer` from the frontend.
2. Finds the interview using its session ID and user ID.
3. Sends the candidate's answer to Groq for evaluation.
4. Extracts feedback from the Groq response.
5. Stores the user's answer and AI feedback in the interview messages.

**If the interview is complete:**
1. Sends the answer to Groq for scoring.
2. Extracts the score and restricts it to the 10–100 range.
3. Updates the interview score and completion status.
4. Stores final feedback.
5. Calculates interview duration in minutes.
6. Saves the updated interview.
7. Returns feedback, score, and completion status.

**If the interview is not complete:**
1. Sends the previous answer to Groq.
2. Generates the next technical question.
3. Saves the interview.
4. Returns feedback and the next question to the frontend.

### 5. Get All Completed Interviews

**Function:** `getInterviews(req, res)`

**Purpose:** Retrieves all completed interviews belonging to the logged-in user.

**Flow:**
1. Finds interviews using `userId` and `isComplete: true`.
2. Selects the required fields using `.select()`.
3. Sorts interviews by creation date in descending order.
4. Uses `.map()` to format the interview data.
5. Sends the formatted interview list to the frontend using `res.json()`.

### 6. Get Single Interview

**Function:** `getInterview(req, res)`

**Purpose:** Retrieves the details of a particular interview.

**Flow:**
1. Receives the interview ID from `req.params.id`.
2. Finds the interview using its ID and logged-in user's ID.
3. Checks whether the interview exists.
4. Returns a 404 response if it is not found.
5. Sends the complete interview details to the frontend.

### 7. Controller Export

```js
module.exports = {
    startInterview,
    submitAnswer,
    getInterviews,
    getInterview
}
```

Exports all four controller functions so they can be connected to the interview routes.


## Step 16. Resume Analysis Controller

**File:** `src/controllers/resumeController.js`

### 1. Groq Initialization
- Import and initialize the Groq SDK using the API key stored in `.env`.
- Used to analyze the extracted resume text using an AI model.

### 2. Available Domains
- Create a `DOMAINS` array containing predefined interview domains:
  - JavaScript/Node.js
  - React
  - Python
  - Data Science
  - DevOps
  - System Design
  - Database Design
  - General

### 3. PDF Text Extraction – `extractTextFromPdf()`
- Accepts the uploaded PDF buffer.
- Uses PDF.js to load and read the PDF.
- Iterates through every page.
- Extracts text from each page and combines it into one string.
- Returns the extracted resume text.

### 4. Resume Upload Validation – `analyzeResume()`
- Checks whether a file has been uploaded using `req.file`.
- Returns a 400 response if no file is provided.
- Checks the uploaded file's MIME type.
- Extracts text using PDF.js for PDF files.
- Reads the buffer as UTF-8 for plain text files.
- Checks whether at least 50 characters of text were extracted.
- Returns an error if extraction fails.

### 5. Resume Text Processing
- Uses `.slice(0, 6000)` to limit the resume text to 6000 characters.
- Creates an AI prompt containing the resume text and available interview domains.

### 6. AI Resume Analysis
- Sends the prompt to Groq using `chat.completions.create()`.
- Requests a JSON response containing:
  - Professional summary
  - Experience level
  - Skills detected
  - Professional strengths
  - Recommended interview domains
  - Confidence scores

### 7. Parse and Validate AI Response
- Extracts the JSON object from the AI response.
- Uses `JSON.parse()` to convert JSON text into a JavaScript object.
- Filters recommended domains to keep only valid domains from the `DOMAINS` array.
- Handles parsing and server errors.

### 8. Send Response
- Sends the final analysis to the frontend using `res.json({ analysis })`.

### 9. Export Controller
- Exports `analyzeResume` using `module.exports`.
- Used by the resume routes to handle resume analysis requests.


## Step 17. Resume Routes & Multer Setup

**File:** `src/routes/resume.js`

### 1. Import Dependencies
- Import Express to create API routes.
- Import Multer to handle file uploads.
- Import `analyzeResume` from `resumeController`.
- Import `authMiddleware` to protect the resume analysis route.

### 2. Create Router
- Use `express.Router()` to create a separate router for resume-related APIs.

### 3. Configure Multer
- Use `multer.memoryStorage()` to temporarily store uploaded files in RAM.
- Set the maximum file size to 5 MB using `limits`.
- Configure `fileFilter` to allow only these file types:
  - PDF
  - TXT
  - DOC
  - DOCX

### 4. File Validation
- Check the uploaded file's MIME type using `file.mimetype`.
- Use `allowedTypes.includes()` to check whether the file type is supported.
- `cb(null, true)` accepts the file.
- `cb(new Error("Invalid file type"), false)` rejects unsupported files.

### 5. Resume Analysis Route

**Endpoint:** `POST /api/resume/analyze`

```js
route.post(
    "/analyze",
    authMiddleware,
    upload.single("resume"),
    analyzeResume
)
```


Request flow:
1. `authMiddleware` verifies the user's JWT token.
2. `upload.single("resume")` accepts one uploaded file.
3. Multer makes the uploaded file available through `req.file`.
4. `analyzeResume` extracts and analyzes the resume.

### 6. Export Router
- Export the router using `module.exports = route`.
- Import and mount it in `index.js` using:

```js
app.use('/api/resume', resumeRoutes)
```