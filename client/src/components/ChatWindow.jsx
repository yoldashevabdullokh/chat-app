import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import { User, Phone, MoreVertical, Search } from 'lucide-react';

const ChatWindow = ({ selectedChat, messages, onSendMessage, currentUser }) => {
    const scrollRef = useRef();

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    if (!selectedChat) {
        return (
            <div className="flex-1 flex items-center justify-center bg-telegram-dark">
                <div className="bg-telegram-lightDark px-6 py-2 rounded-full text-telegram-subText">
                    Xabar yozish uchun chatni tanlang
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-telegram-dark relative">
            {/* Header */}
            <div className="p-4 bg-telegram-lightDark border-b border-gray-800 flex items-center justify-between z-10 shadow-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold">
                        {selectedChat.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h3 className="font-bold leading-tight">{selectedChat.username}</h3>
                        <span className="text-xs text-telegram-lightBlue">Onlayn</span>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-telegram-subText">
                    <Search size={20} className="hidden sm:block cursor-pointer hover:text-white" />
                    <Phone size={20} className="hidden sm:block cursor-pointer hover:text-white" />
                    <MoreVertical size={20} className="cursor-pointer hover:text-white" />
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 pb-24" ref={scrollRef}>
                {messages.length === 0 ? (
                    <div className="flex justify-center mt-10">
                        <span className="bg-telegram-lightDark/50 text-xs px-3 py-1 rounded-full text-telegram-subText">
                            Hali xabarlar yo'q
                        </span>
                    </div>
                ) : (
                    messages.map((msg, i) => (
                        <MessageBubble
                            key={msg._id || i}
                            message={msg}
                            isOwn={msg.senderId === currentUser._id}
                        />
                    ))
                )}
            </div>

            {/* Input Area */}
            <MessageInput onSend={onSendMessage} />
        </div>
    );
};

export default ChatWindow;
