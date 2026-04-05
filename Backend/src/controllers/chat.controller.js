const chatModel = require('../models/chat.model');
const messageModel = require('../models/message.model');

async function createChat(req, res) {
    const { title } = req.body;
    const user = req.user;

    const chat = await chatModel.create({
        user: user._id,
        title
    });
    
    res.status(201).json({
        message: "Chat created successfully",
        chat: {
            _id: chat._id,
            title: chat.title,
            lastActivity: chat.lastActivity,
            user: chat.user
        }
    });
}

// Get all chats for the authenticated user
async function getChats(req, res) {
    try {
        const user = req.user;
        
        const chats = await chatModel.find({ user: user._id })
            .sort({ lastActivity: -1 })
            .select('_id title lastActivity');
            
        res.status(200).json({
            message: "Chats retrieved successfully",
            chats
        });
    } catch (error) {
        console.error("Error fetching chats:", error);
        res.status(500).json({
            message: "Failed to fetch chats",
            error: error.message
        });
    }
}

// Get messages for a specific chat
async function getChatMessages(req, res) {
    try {
        const { chatId } = req.params;
        const user = req.user;
        
        // First verify that the chat belongs to the authenticated user
        const chat = await chatModel.findOne({ 
            _id: chatId, 
            user: user._id 
        });
        
        if (!chat) {
            return res.status(404).json({
                message: "Chat not found or access denied"
            });
        }
        
        // Fetch messages for this chat
        const messages = await messageModel.find({ chat: chatId })
            .sort({ createdAt: 1 })
            .select('content role createdAt');
            
        res.status(200).json({
            message: "Messages retrieved successfully",
            messages
        });
    } catch (error) {
        console.error("Error fetching messages:", error);
        res.status(500).json({
            message: "Failed to fetch messages",
            error: error.message
        });
    }
}

module.exports = {
    createChat,
    getChats,
    getChatMessages
};