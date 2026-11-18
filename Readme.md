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

| Package | Purpose |
|---|---|
| `bcryptjs` | Hash and compare passwords |
| `cors` | Allow frontend-backend communication |
| `dotenv` | Load environment variables from `.env` |
| `express` | Backend framework for APIs and routes |
| `groq-sdk` | Integrate Groq AI models |
| `jsonwebtoken` | Generate and verify JWT tokens |
| `mongoose` | MongoDB object modeling |
| `multer` | Handle file uploads |
| `pdf-parse` | Extract text from PDFs |
| `pdfjs-dist` | PDF processing and parsing |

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

| Method | Purpose |
|---|---|
| `mongoose.connect()` | Establish connection with MongoDB |
| `async/await` | Handle asynchronous database operations |
| `try-catch` | Handle connection errors |
| `process.exit(1)` | Terminate application if connection fails |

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

| Field | Important Properties |
|---|---|
| `userName` | Required, unique, trim, minLength, maxLength |
| `email` | Required, unique, lowercase, trim, regex validation |
| `password` | Required, minimum 8 characters, `select: false` |
| `createdAt` | Default: `Date.now`, immutable |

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

| HTTP Method | Endpoint | Controller | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | `register` | Register a new user |
| POST | `/api/auth/login` | `login` | Authenticate user |
| GET | `/api/auth/me` | `getMe` | Retrieve current user |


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

