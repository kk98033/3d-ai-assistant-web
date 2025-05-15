// components/FAQPage.jsx
import React, { useEffect, useState } from 'react';
import QuestionItem from './QuestionItem';
import './FAQPage.css';
import { FaCompass, FaExpand } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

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


const FAQPage = () => {
    const navigate = useNavigate();

    const [isFullScreen, setIsFullScreen] = useState(false);

    useEffect(() => {
        const handleFullScreenChange = () => {
            setIsFullScreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullScreenChange);
        return () => {
            document.removeEventListener('fullscreenchange', handleFullScreenChange);
        };
    }, []);

    const toggleFullScreen = () => {
        const elem = document.documentElement;
        if (!document.fullscreenElement) {
            elem.requestFullscreen?.();
        } else {
            document.exitFullscreen?.();
        }
    };

    const [openIndex, setOpenIndex] = useState(null);

    const handleToggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="faq-page">
            {/* <button onClick={toggleFullScreen} className="fullscreen-toggle">
                {isFullScreen ? <FaCompass size={20} /> : <FaExpand size={20} />}
            </button> */}
            <button onClick={() => navigate(-1)} className="back-button">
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
                />
            ))}
        </div>
    );
};

export default FAQPage;
