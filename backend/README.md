# Code Arena – AI Coding Battle (Backend API)

Production-grade Node.js, Express (ES Modules), Socket.IO, and MongoDB backend for **Code Arena – AI Coding Battle**.

---

## 🛠️ Tech Stack & Architecture

- **Runtime & Framework**: Node.js, Express.js (ES Modules)
- **Database**: MongoDB & Mongoose ODM
- **Real-Time Duels**: Socket.IO
- **Security**: Helmet (CSP enabled), CORS, express-rate-limit, express-mongo-sanitize, hpp, bcryptjs
- **Authentication**: JWT Access Tokens & HTTP-only `SameSite=Strict` Refresh Token Cookies
- **Logging**: Winston Logger (Console + File transports in `logs/`)
- **Documentation**: Swagger UI & OpenAPI 3.0 at `/api-docs`

---

## 📁 Project Structure

```text
backend/
├── config/             # Environment, Database, JWT, CORS, Winston Logger & Swagger
├── constants/          # HTTP status codes, API messages, User roles
├── controllers/        # Thin MVC controllers (req/res handlers)
├── middleware/         # Auth protection, Rate limiter, Sanitizer, Error handling
├── models/             # Mongoose database models & indexes (User.js)
├── routes/             # Express routes & OpenAPI annotations (/api/v1)
├── services/           # Domain business logic & services (authService.js)
│   └── ai/             # Placeholder for Google Gemini AI integration
├── sockets/            # Socket.IO initialization & real-time event hub
├── utils/              # ApiError, ApiResponse, asyncHandler helpers
├── validators/         # express-validator rules (authValidator.js)
├── tests/              # Unit & Integration test scaffolding
├── app.js              # Express app pipeline
└── server.js           # Server bootstrapper & database listener
```

---

## 🚀 Setup & Execution Guide

### 1. Prerequisites
- Node.js (v20+ recommended)
- MongoDB running locally on `mongodb://127.0.0.1:27017` or MongoDB Atlas connection URI

### 2. Environment Configuration
Ensure `backend/.env` is configured:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/code-arena
JWT_SECRET=supersecret_jwt_access_key_code_arena_2026
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=supersecret_jwt_refresh_key_code_arena_2026
JWT_REFRESH_EXPIRES_IN=7d
COOKIE_SECRET=supersecret_cookie_signing_key_2026
```

### 3. Installation & Local Development
```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Run development server with auto-reload (nodemon)
npm run dev

# Or start in production mode
npm run start
```

---

## 📑 API Endpoints & Documentation

Interactive OpenAPI 3.0 Swagger UI documentation is available at:
👉 **`http://localhost:5000/api-docs`**

### Health Diagnostics
- **`GET /api/v1/health`**: Returns system uptime, memory usage, CPU load, and DB status.

### Authentication Module
- **`POST /api/v1/auth/register`**: Register new user.
- **`POST /api/v1/auth/login`**: Authenticate credentials & issue tokens.
- **`POST /api/v1/auth/logout`**: Clear refresh tokens and auth cookies.
- **`GET /api/v1/auth/profile`**: Get current user profile (Protected).
- **`PUT /api/v1/auth/profile`**: Update username and avatar (Protected).
- **`POST /api/v1/auth/refresh-token`**: Rotate refresh token & issue new access token.

---

## 🐳 Docker Deployment

To run using Docker Compose:
```bash
cd backend
docker-compose up --build
```
