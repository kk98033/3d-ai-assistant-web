// src/components/AssistantUI.jsx
import React, { useEffect, useState } from 'react';
import './AssistantUI.css';
import { FaMicrophone, FaCamera, FaQuestionCircle, FaFlag, FaMapSigns } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const AssistantUI = ({ onNavigate }) => {
    const allQuestions = [
        "資工系主要學什麼？",
        "一定要會寫程式才讀得來嗎？",
        "資工系會學人工智慧嗎？",
        "系上有哪些熱門課程？",
        "資工系畢業後可以做什麼工作？",
        "有機會參加專題或競賽嗎？",
        "需要自備筆電嗎？",
        "系上有學長姊可以請教嗎？",
        "臺東大學在哪裡？交通方便嗎？",
        "學校的學習風氣怎麼樣？",
        "除了讀書，還有什麼社團或活動？",
        "大一大二的課程會不會很難？",
        "學校資源多嗎？有實驗室嗎？",
        "有提供跨領域的選修課嗎？",
        "學校有宿舍嗎？怎麼申請？",
        "一間宿舍住幾個人？環境怎麼樣？",
        "宿舍附近有便利商店或超商嗎？",
        "學校附近好租房子嗎？",
        "臺東生活開銷高嗎？",
        "家長可以參觀校園嗎？"
    ];

    const [randomQuestions, setRandomQuestions] = useState([]);

    useEffect(() => {
        const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
        setRandomQuestions(shuffled.slice(0, 3));
    }, []);

    const handleQuickAsk = (q) => {
        alert(`🔍 查詢 AI：「${q}」`);
        // 或你可以整合語音、chatbox 發問邏輯
    };

    return (
        <div className="assistant-ui">
            <div className="top-buttons">
                <button className="ui-button guide-button" onClick={() => onNavigate('flow')}>
                    系所介紹 <FaFlag />
                </button>
                <button className="ui-button photo-button" onClick={() => onNavigate('campus')}>
                    校園生活資訊 <FaMapSigns />
                </button>
                <button className="ui-button faq-button" onClick={() => onNavigate('faq')}>
                    常見問答 <FaQuestionCircle />
                </button>
            </div>

            <div className="faq-options">
                {randomQuestions.map((q, index) => (
                    <button key={index} className="faq-option" onClick={() => handleQuickAsk(q)}>
                        {q}
                    </button>
                ))}
            </div>
        </div>
    );
};
export default AssistantUI;
