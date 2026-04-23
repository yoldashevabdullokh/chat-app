import React, { useState } from 'react';
import { Send, Smile, Paperclip } from 'lucide-react';

const MessageInput = ({ onSend }) => {
    const [text, setText] = useState('');

    const handleSend = (e) => {
        if (e) e.preventDefault();
        if (!text.trim()) return;
        onSend(text);
        setText('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            handleSend();
        }
    };

    return (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-telegram-dark z-10">
            <form onSubmit={handleSend} className="max-w-4xl mx-auto flex items-center gap-2 bg-telegram-lightDark p-2 rounded-xl border border-gray-800">
                <button type="button" className="p-2 text-telegram-subText hover:text-white transition-colors">
                    <Paperclip size={24} />
                </button>
                <input
                    type="text"
                    className="flex-1 bg-transparent p-2 focus:outline-none placeholder-telegram-subText"
                    placeholder="Xabar yozing..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button type="button" className="p-2 text-telegram-subText hover:text-white transition-colors">
                    <Smile size={24} />
                </button>
                <button
                    type="submit"
                    disabled={!text.trim()}
                    className={`p-2 rounded-lg transition-colors ${text.trim() ? 'text-telegram-lightBlue hover:text-white' : 'text-telegram-subText'
                        }`}
                >
                    <Send size={24} />
                </button>
            </form>
        </div>
    );
};

export default MessageInput;
