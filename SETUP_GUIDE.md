# ChatGT - Setup and Troubleshooting Guide

## Issues Fixed

The following issues were identified and fixed to make the login, register, and chat pages work with the backend:

### 1. CORS Configuration
- **Problem**: CORS was not properly configured for all methods and headers
- **Fix**: Updated `Backend/src/app.js` to include proper CORS configuration with methods and headers

### 2. Cookie Security
- **Problem**: Cookies were set without proper security attributes
- **Fix**: Updated `Backend/src/controllers/auth.controller.js` to set cookies with `httpOnly`, `secure`, `sameSite`, and `maxAge` options

### 3. Socket.io CORS
- **Problem**: Socket.io server had no CORS configuration
- **Fix**: Updated `Backend/src/sockets/sockets.server.js` to include CORS configuration

### 4. Frontend Error Handling
- **Problem**: Login and Register pages didn't show error messages
- **Fix**: Updated `Frontend/src/pages/Login.jsx` and `Frontend/src/pages/Register.jsx` with proper error handling and display

### 5. Authentication Flow
- **Problem**: Home page didn't check authentication status
- **Fix**: Updated `Frontend/src/pages/Home.jsx` to check authentication and redirect to login if needed

### 6. Chat ID Mismatch
- **Problem**: Frontend used nanoid() for chat IDs but backend used MongoDB _id
- **Fix**: Updated `Frontend/src/pages/Home.jsx` to properly handle both ID types

## Prerequisites

Before running the application, ensure you have:

1. **Node.js** (v18 or higher)
2. **MongoDB** running locally on port 27017

## Installation

### Backend Setup

```bash
# Navigate to backend directory
cd Backend

# Install dependencies
npm install

# Create .env file (already exists, but verify contents)
# Ensure MONGO_URI and JWT_SECRET are set
```

### Frontend Setup

```bash
# Navigate to frontend directory
cd Frontend

# Install dependencies
npm install
```

## Running the Application

### Start MongoDB (if not already running)

```bash
# On Windows
mongod

# On Mac/Linux
sudo systemctl start mongod
# or
brew services start mongodb-community
```

### Start Backend Server

```bash
# In Backend directory
npm run dev

# Server should start on http://localhost:4000
```

### Start Frontend Development Server

```bash
# In Frontend directory (new terminal)
npm run dev

# Frontend should start on http://localhost:5173
```

## Testing the Application

### 1. Test Backend Health

Open browser and visit: `http://localhost:4000/api/health`

You should see:
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

### 2. Test Registration

1. Open `http://localhost:5173/register`
2. Fill in the registration form
3. Click "Create Account"
4. Should redirect to home page on success

### 3. Test Login

1. Open `http://localhost:5173/login`
2. Enter registered email and password
3. Click "Sign in"
4. Should redirect to home page on success

### 4. Test Chat

1. After logging in, you should see the chat interface
2. Click "New Chat" to create a chat
3. Type a message and send
4. AI should respond (requires valid API keys)

## Troubleshooting

### Common Issues

#### 1. "Cannot connect to backend" error

**Check:**
- Backend server is running on port 4000
- Frontend `.env` file has correct `VITE_API_BASE_URL`
- CORS configuration in backend allows frontend origin

**Test:**
```bash
curl http://localhost:4000/api/health
```

#### 2. "MongoDB connection failed" error

**Check:**
- MongoDB is running
- `MONGO_URI` in `Backend/.env` is correct
- MongoDB is listening on the correct port (default 27017)

**Test:**
```bash
mongosh mongodb://localhost:27017/chat-gpt
```

#### 3. "Unauthorized" error on chat page

**Check:**
- You are logged in (cookie is set)
- Browser allows cookies from localhost
- `withCredentials: true` is set in axios requests

#### 4. Socket.io connection failed

**Check:**
- Backend server is running
- Socket.io CORS configuration matches frontend origin
- Browser console shows no CORS errors

#### 5. Registration/Login not working

**Check browser console for errors**
- Network tab: Check if request was sent to correct URL
- Console tab: Check for JavaScript errors

**Common fixes:**
- Clear browser cookies and cache
- Restart both frontend and backend servers
- Verify `.env` files are correct

### Environment Variables

#### Backend (.env)
```
MONGO_URI=mongodb://localhost:27017/chat-gpt
JWT_SECRET=your-secret-key-here
PORT=4000
GROQ_API_KEY=your-groq-api-key
PINECONE_API_KEY=your-pinecone-api-key
PINECONE_INDEX_NAME=chat-memory
COHERE_API_KEY=your-cohere-api-key
```

#### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:4000
VITE_SOCKET_URL=http://localhost:4000
```

### Debug Mode

To get more detailed logs:

1. **Backend**: Check terminal where `npm run dev` is running
2. **Frontend**: Open browser developer tools (F12) and check Console and Network tabs

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | /api/health | Health check | No |
| POST | /api/auth/register | Register new user | No |
| POST | /api/auth/login | Login user | No |
| GET | /api/chat | Get all chats | Yes |
| POST | /api/chat | Create new chat | Yes |
| GET | /api/chat/messages/:chatId | Get chat messages | Yes |

## Socket.io Events

| Event | Direction | Description |
|-------|-----------|-------------|
| ai-message | Client → Server | Send a message to AI |
| ai-response | Server → Client | Receive AI response |