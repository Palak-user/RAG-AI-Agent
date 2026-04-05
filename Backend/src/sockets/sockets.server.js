const { Server } = require("socket.io");
const cookie = require("cookie");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const chatModel = require("../models/chat.model");
const aiService = require("../services/ai.service");
const messageModel = require("../models/message.model");
const { createMemory, queryMemory } = require("../services/vector.service");

function initSocketServer(httpServer) {
    const io = new Server(httpServer, {
        cors: {
            origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
            credentials: true,
            methods: ['GET', 'POST']
        }
    });

    io.use(async (socket, next) => {
        const cookies = cookie.parse(socket.handshake.headers.cookie || "");
        console.log("Socket connection cookies:", cookies);
        if (!cookies.token) {
            return next(new Error("Authentication error: No token provided"));
        }
        try {
            const decoded = jwt.verify(cookies.token, process.env.JWT_SECRET);
            const user = await userModel.findById(decoded.id);
            socket.user = user;
            next();
        } catch (err) {
            return next(new Error("Authentication error: Invalid token"));
        }
    });

    io.on("connection", (socket) => {
        console.log("Client connected:", socket.id);

        socket.on("ai-message", async (messagePayload) => {
            console.log(messagePayload);

            if (!messagePayload.content || !messagePayload.chat) {
                return socket.emit("ai-response", {
                    content: "Message content is required.",
                    chat: messagePayload.chat,
                    error: true
                });
            }

            try {
                await messageModel.create({
                    chat: messagePayload.chat,
                    sender: socket.user._id,
                    content: messagePayload.content,
                    role: "user"
                });

                // Update the chat's last activity
                await chatModel.findByIdAndUpdate(messagePayload.chat, {
                    lastActivity: new Date()
                });

                await createMemory({
                    text: messagePayload.content,
                    messageId: String(socket.user._id) + "-" + Date.now(),
                    metadata: {
                        userId: socket.user._id.toString(),
                        role: "user",
                        content: messagePayload.content
                    }
                });

                const memories = await queryMemory({
                    queryText: messagePayload.content
                });

                const memoryContext = memories.length > 0
                    ? memories.map(function(m) { return m.metadata.content; }).join("\n")
                    : "";

                const chatHistory = (await messageModel.find({
                    chat: messagePayload.chat
                }).sort({ createdAt: -1 }).limit(20).lean()).reverse();

                const contextMessages = [];
                if (memoryContext) {
                    contextMessages.push({ role: "user", content: "Here is some past context:\n" + memoryContext });
                    contextMessages.push({ role: "assistant", content: "I understand the past context." });
                }

                const historyMessages = chatHistory.map(function(item) {
                    return {
                        role: item.role === "model" ? "assistant" : item.role,
                        content: item.content
                    };
                });

                const messages = contextMessages.concat(historyMessages);

                const response = await aiService.generateResponse(messages);

                await messageModel.create({
                    chat: messagePayload.chat,
                    sender: socket.user._id,
                    content: response,
                    role: "assistant"
                });

                await createMemory({
                    text: response,
                    messageId: "assistant-" + Date.now(),
                    metadata: {
                        userId: socket.user._id.toString(),
                        role: "assistant",
                        content: response
                    }
                });

                socket.emit("ai-response", {
                    content: response,
                    chat: messagePayload.chat
                });

            } catch (error) {
                console.error("Error generating AI response:", error);
                socket.emit("ai-response", {
                    content: "Sorry, I encountered an error while processing your request.",
                    chat: messagePayload.chat,
                    error: true
                });
            }
        });
    });
}

module.exports = initSocketServer;