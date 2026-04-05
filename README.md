# ChatGPT Clone - Full Stack Application

A full-stack ChatGPT clone built with React (Vite) frontend and Node.js/Express backend with real-time AI chat capabilities.

## Tech Stack

### Frontend
- React 19 with Vite
- Redux Toolkit for state management
- React Router for navigation
- Socket.io client for real-time communication
- Axios for HTTP requests

### Backend
- Node.js with Express
- MongoDB with Mongoose
- Socket.io for real-time AI responses
- JWT authentication with cookies
- Integration with GROQ API for AI

## Prerequisites

- Node.js installed
- MongoDB running locally on `mongodb://localhost:27017`

## Project Structure

```
/
├── Backend/           # Express backend server
│   ├── src/
│   │   ├── app.js
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── db/
│   │   └── sockets/
│   ├── .env
│   └── package.json
├── Frontend/          # React frontend application
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── store/
│   │   └── styles/
│   └── package.json
└── README.md
```

## Setup Instructions

### 1. Backend Setup

```bash
cd Backend
npm install
npm run dev
```

The backend will start on `http://localhost:4000`

### 2. Frontend Setup

Open a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

## Features

- **User Authentication**: Register and login with email/password
- **Real-time Chat**: Send messages and get AI responses in real-time via Socket.io
- **Chat History**: All chats are saved and can be accessed from the sidebar
- **Multiple Conversations**: Create new chats and switch between them
- **Responsive Design**: Works on desktop and mobile devices

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Chat
- `GET /api/chat` - Get all user's chats
- `POST /api/chat` - Create a new chat
- `GET /api/chat/messages/:chatId` - Get messages for a specific chat

## Environment Variables

The backend uses the following environment variables (configured in `.env`):

- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for JWT token signing
- `GROQ_API_KEY` - API key for GROQ AI service
- `PORT` - Server port (default: 4000)
- `PINECONE_API_KEY` - API key for Pinecone vector database
- `PINECONE_INDEX_NAME` - Pinecone index name
- `COHERE_API_KEY` - API key for Cohere AI service

## Development Notes

- The frontend uses Vite's proxy to forward `/api` requests to the backend
- CORS is configured to allow requests from `http://localhost:5173`
- Authentication uses HTTP-only cookies for security