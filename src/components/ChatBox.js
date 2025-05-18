import React, { useEffect, useRef } from 'react';
import './ChatBox.css';
import { useChat } from '../context/ChatContext';

const ChatBox = () => {
    const { chatHistory, addMessage } = useChat();
    const chatEndRef = useRef(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'p') {
                addMessage("這是測試訊息 (P 鍵新增)", "user");
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [addMessage]);

    useEffect(() => {
        scrollToBottom();
    }, [chatHistory]);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const allHidden = chatHistory.every(msg => msg.visible === false);

    return (
        <div className={`chat-box ${allHidden ? 'hidden' : ''}`}>
            <div className="chat-history">
                {chatHistory.map((msg, index) => (
                    <div
                        key={index}
                        className={`chat-message ${msg.sender} ${msg.visible ? '' : 'fade-out'}`}
                    >
                        {msg.text}
                    </div>
                ))}
                <div ref={chatEndRef} />
            </div>
        </div>
    );
};

export default ChatBox;
