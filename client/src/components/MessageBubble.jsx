import React from 'react';
import { format } from 'date-fns';

const MessageBubble = ({ message, isOwn }) => {
    const time = format(new Date(message.createdAt), 'HH:mm');

    return (
        <div className={`flex w-full ${isOwn ? 'justify-end' : 'justify-start'}`}>
            <div
                className={`max-w-[70%] px-3 py-2 rounded-2xl relative shadow-sm ${isOwn
                        ? 'bg-telegram-messageRight text-white rounded-br-none'
                        : 'bg-telegram-messageLeft text-white rounded-bl-none'
                    }`}
            >
                <p className="pb-1 pr-6 break-words">{message.message}</p>
                <span className="absolute bottom-1 right-2 text-[10px] text-telegram-subText opacity-80">
                    {time}
                </span>
            </div>
        </div>
    );
};

export default MessageBubble;
