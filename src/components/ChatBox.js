// src\components\ChatBox.js
import React, { useEffect, useRef, useState } from 'react';
import './ChatBox.css';
import { useChat } from '../context/ChatContext';

const ChatBox = ({ isThinking, thinkingMessage, toolSteps }) => {
    const { chatHistory, addMessage } = useChat();
    const chatEndRef = useRef(null);
    const [showSteps, setShowSteps] = useState(true);
    const [audioEnded, setAudioEnded] = useState(true);
    const hideTimerRef = useRef(null);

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
    }, [chatHistory, toolSteps]);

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
                {showSteps && toolSteps.length > 0 && (
                    <div className="chat-message steps">
                        {toolSteps.map((step, idx) => (
                            <div key={idx} className="step-item">
                                <div><strong>正在思考：</strong>{step.thought}</div>
                                <div><strong>調用工具：</strong>{step.action}</div>
                                <div><strong>工具輸入：</strong>{step.tool_input}</div>
                                <div><strong>觀察結果：</strong>{step.observation}</div>
                            </div>
                        ))}
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            {/* 顯示處理狀態（放在左下角） */}
            {isThinking && (
                <div className="thinking-status-bar">
                    <div className="spinner" />
                    <span className="status-text">{thinkingMessage || '正在處理中...'}</span>
                </div>
            )}
        </div>
    );
};

export default ChatBox;