import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import ChatList from './components/ChatList';
import ChatWindow from './components/ChatWindow';

const socket = io('http://localhost:5001');

function App() {
    const [user, setUser] = useState(null);
    const [username, setUsername] = useState('');
    const [allUsers, setAllUsers] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [unreadCounts, setUnreadCounts] = useState({}); // { userId: count }

    useEffect(() => {
        if (user) {
            socket.emit('registerUser', user._id);
            fetchUsers();
        }

        socket.on('receivePrivateMessage', (message) => {
            setMessages((prev) => [...prev, message]);

            // Update unread count if message is not from selected chat
            if (!selectedChat || selectedChat._id !== message.senderId) {
                if (message.senderId !== user?._id) { // Don't count own messages
                    setUnreadCounts(prev => ({
                        ...prev,
                        [message.senderId]: (prev[message.senderId] || 0) + 1
                    }));
                }
            }
        });

        socket.on('chatHistory', (history) => {
            setMessages(history);
        });

        socket.on('userConnected', () => fetchUsers());
        socket.on('userDisconnected', () => fetchUsers());

        return () => {
            socket.off('receivePrivateMessage');
            socket.off('chatHistory');
            socket.off('userConnected');
            socket.off('userDisconnected');
        };
    }, [user]);

    useEffect(() => {
        if (selectedChat && user) {
            setMessages([]); // Clear while loading
            socket.emit('getChatHistory', { senderId: user._id, receiverId: selectedChat._id });

            // Reset unread count for selected chat
            setUnreadCounts(prev => ({
                ...prev,
                [selectedChat._id]: 0
            }));
        }
    }, [selectedChat, user]);

    const fetchUsers = async () => {
        try {
            const res = await axios.get('http://localhost:5001/api/users');
            setAllUsers(res.data.filter(u => user && u._id !== user._id));
        } catch (err) {
            console.error('Foydalanuvchilarni yuklashda xatolik:', err);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!username.trim()) return;
        try {
            const res = await axios.post('http://localhost:5001/api/users/register', { username });
            setUser(res.data);
        } catch (err) {
            alert('Ro\'yxatdan o\'tishda xatolik yuz berdi');
        }
    };

    const sendMessage = (text) => {
        if (!text.trim() || !selectedChat) return;
        socket.emit('sendPrivateMessage', {
            senderId: user._id,
            receiverId: selectedChat._id,
            message: text
        });
    };

    if (!user) {
        return (
            <div className="flex h-screen items-center justify-center bg-telegram-dark p-4">
                <div className="w-full max-w-md bg-telegram-lightDark p-8 rounded-2xl shadow-2xl border border-gray-800">
                    <h2 className="text-3xl font-bold text-center mb-6 text-telegram-blue">Chat</h2>
                    <form onSubmit={handleRegister} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-telegram-subText">Foydalanuvchi nomi (Username)</label>
                            <input
                                type="text"
                                className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-telegram-lightBlue"
                                placeholder="Ismingizni kiriting..."
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-telegram-lightBlue p-3 rounded-lg font-bold hover:bg-blue-600 transition-colors"
                        >
                            Kirish
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-telegram-dark">
            {/* Sidebar */}
            <ChatList
                users={allUsers}
                onSelect={setSelectedChat}
                selectedChat={selectedChat}
                unreadCounts={unreadCounts}
            />

            {/* Main Chat Area */}
            <ChatWindow
                selectedChat={selectedChat}
                messages={messages}
                onSendMessage={sendMessage}
                currentUser={user}
            />
        </div>
    );
}

export default App;
