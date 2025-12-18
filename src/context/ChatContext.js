// src\context\ChatContext.js
import React, { createContext, useState, useContext } from 'react';

// 創建上下文
const ChatContext = createContext();

// 提供上下文的組件
export const ChatProvider = ({ children }) => {
    const [chatHistory, setChatHistory] = useState([]);
    const [bgImageIndex, setBgImageIndex] = useState(0);

    const imageList = [
        '/images/1.JPG',
        '/images/2.gif',
        '/images/3.jpg',
        '/images/4.JPG',
        '/images/5.PNG',
        '/images/6.jpg',
    ];

    // 新增聊天消息
    const addMessage = (message, sender, type = 'normal') => {
        const timestamp = Date.now();
        const newMessage = { text: message, sender, timestamp, visible: true, type };
    
        setChatHistory((prev) => [...prev, newMessage]);
    
        setTimeout(() => {
            setChatHistory((prev) =>
                prev.map((msg) =>
                    msg.timestamp === timestamp ? { ...msg, visible: false } : msg
                )
            );
        }, 30000);
    
        return timestamp;
    };    

    // 更新最後一則 AI 訊息（用於 stream_chat）
    const updateLastAIMessage = (newText, timestamp) => {
        setChatHistory((prevMessages) => {
            return prevMessages.map((msg) =>
                msg.sender === 'ai' && msg.timestamp === timestamp
                    ? { ...msg, text: newText }
                    : msg
            );
        });
    };
         
    // 清空聊天記錄
    const clearMessages = () => {
        setChatHistory([]);
    };

    // 更換背景圖片
    const cycleBackgroundImage = () => {
        const newIndex = (bgImageIndex + 1) % imageList.length; // 使用當前狀態計算新索引
        setBgImageIndex(newIndex); // 更新狀態
        document.body.style.backgroundImage = `url(${imageList[newIndex]})`; // 更新背景圖片
    };

    return (
        <ChatContext.Provider
            value={{
                chatHistory,
                addMessage,
                clearMessages,
                cycleBackgroundImage,
                updateLastAIMessage,
                bgImageIndex,
                imageList,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
};

// 自訂 hook 方便使用上下文
export const useChat = () => {
    return useContext(ChatContext);
};
