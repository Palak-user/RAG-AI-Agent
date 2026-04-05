const express = require('express');
const authMiddleware = require('../middlewares/auth.middleware');
const chatController = require('../controllers/chat.controller');

const router = express.Router();

// POST /api/chat - Create a new chat
router.post('/', authMiddleware.authUser, chatController.createChat);

// GET /api/chat - Get all chats for the authenticated user
router.get('/', authMiddleware.authUser, chatController.getChats);

// GET /api/chat/messages/:chatId - Get messages for a specific chat
router.get('/messages/:chatId', authMiddleware.authUser, chatController.getChatMessages);

module.exports = router;
