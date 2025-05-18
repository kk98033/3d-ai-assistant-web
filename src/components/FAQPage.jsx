// components/FAQPage.jsx
import React, { useEffect, useState } from 'react';
import QuestionItem from './QuestionItem';
import './FAQPage.css';

const questions = [
    {
        question: '資工系主要學什麼？',
        answer: '資工系會學習程式設計、資料結構、AI、網路、系統設計等核心技術。',
    },
    {
        question: '學校有宿舍嗎？怎麼申請？',
        answer: '有，臺東大學提供新生優先住宿，申請流程會在錄取後公告。',
    },
    {
        question: '一定要會寫程式才讀得來嗎？',
        answer: '不需要！我們從零開始教，只要你有興趣，就能學會。',
    },
    {
        question: '臺東生活開銷高嗎？',
        answer: '相對台北便宜許多，吃住花費都比西部城市低，生活品質不錯。',
    }
];

const FAQPage = ({ onBack, onAskAI }) => {
    const [openIndex, setOpenIndex] = useState(null);

    const handleToggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="faq-page">
            <button onClick={onBack} className="back-button">
                ← 返回
            </button>
            <h1 className="faq-title">常見問答</h1>
            {questions.map((item, index) => (
                <QuestionItem
                    key={index}
                    index={index}
                    isOpen={openIndex === index}
                    question={item.question}
                    answer={item.answer}
                    onToggle={handleToggle}
                    onBack={onBack}
                    onAskAI={onAskAI}
                />
            ))}
        </div>
    );
};

export default FAQPage;
