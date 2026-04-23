import React, { useState } from 'react';
import { Search, Edit } from 'lucide-react';

const ChatList = ({ users, onSelect, selectedChat, unreadCounts }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredUsers = users.filter(user =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getUnreadDisplay = (count) => {
        if (!count || count <= 0) return null;
        return count > 99 ? '99+' : count;
    };

    return (
        <div className="w-80 md:w-96 border-r border-gray-800 flex flex-col h-full bg-telegram-lightDark">
            <div className="p-4 flex flex-col gap-4 border-b border-gray-800">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl font-bold">Telegram</h1>
                    <Edit size={20} className="text-telegram-subText cursor-pointer hover:text-white" />
                </div>

                <div className="relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-telegram-subText" />
                    <input
                        type="text"
                        placeholder="Qidirish (Search)..."
                        className="w-full bg-telegram-dark p-2 pl-10 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-telegram-lightBlue"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {filteredUsers.length === 0 ? (
                    <div className="p-4 text-center text-telegram-subText mt-10">
                        {searchTerm ? 'Foydalanuvchi topilmadi' : 'Hozircha hech kim yo\'q'}
                    </div>
                ) : (
                    filteredUsers.map((user) => {
                        const count = unreadCounts?.[user._id] || 0;
                        const displayCount = getUnreadDisplay(count);

                        return (
                            <div
                                key={user._id}
                                onClick={() => onSelect(user)}
                                className={`p-3 mx-2 my-1 rounded-xl flex items-center cursor-pointer hover:bg-slate-800/50 transition-colors gap-3 ${selectedChat?._id === user._id ? 'bg-telegram-blue hover:bg-telegram-blue' : ''
                                    }`}
                            >
                                <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center font-bold text-lg flex-shrink-0">
                                    {user.username.charAt(0).toUpperCase()}
                                </div>
                                <div className="flex-1 overflow-hidden">
                                    <div className="flex justify-between items-center">
                                        <h3 className="font-semibold truncate">{user.username}</h3>
                                        <span className="text-xs text-telegram-subText">Onlayn</span>
                                    </div>
                                    <div className="flex justify-between items-center gap-1">
                                        <p className="text-sm text-telegram-subText truncate">Xabar yozish uchun bosing...</p>
                                        {displayCount && (
                                            <div className="min-w-[20px] h-5 px-1 rounded-full bg-telegram-lightBlue text-[10px] font-bold flex items-center justify-center text-white">
                                                {displayCount}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default ChatList;
