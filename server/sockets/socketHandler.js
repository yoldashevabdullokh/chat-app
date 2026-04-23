const Message = require('../models/Message');
const User = require('../models/User');

const connectedUsers = new Map(); // userId -> socketId

const socketHandler = (io) => {
    io.on('connection', (socket) => {
        console.log('Yangi foydalanuvchi ulandi (New user connected):', socket.id);

        socket.on('registerUser', (userId) => {
            connectedUsers.set(userId, socket.id);
            io.emit('userConnected', userId);
            console.log(`Foydalanuvchi ${userId} ro'yxatga olindi.`);
        });

        socket.on('sendPrivateMessage', async (data) => {
            const { senderId, receiverId, message } = data;
            try {
                const newMessage = new Message({ senderId, receiverId, message });
                await newMessage.save();

                const receiverSocketId = connectedUsers.get(receiverId);
                if (receiverSocketId) {
                    io.to(receiverSocketId).emit('receivePrivateMessage', newMessage);
                }
                // Send back to sender to confirm delivery and for easy UI update
                socket.emit('receivePrivateMessage', newMessage);
            } catch (error) {
                console.error('Xabar yuborishda xatolik:', error);
            }
        });

        socket.on('getChatHistory', async ({ senderId, receiverId }) => {
            try {
                const messages = await Message.find({
                    $or: [
                        { senderId, receiverId },
                        { senderId: receiverId, receiverId: senderId },
                    ],
                }).sort({ createdAt: 1 });
                socket.emit('chatHistory', messages);
            } catch (error) {
                console.error('Tarixni olishda xatolik:', error);
            }
        });

        socket.on('disconnect', () => {
            let disconnectedUserId = null;
            for (const [userId, socketId] of connectedUsers.entries()) {
                if (socketId === socket.id) {
                    disconnectedUserId = userId;
                    connectedUsers.delete(userId);
                    break;
                }
            }
            if (disconnectedUserId) {
                io.emit('userDisconnected', disconnectedUserId);
                console.log(`Foydalanuvchi ${disconnectedUserId} uzildi.`);
            }
        });
    });
};

module.exports = socketHandler;
