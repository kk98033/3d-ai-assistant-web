// components/FAQPage.jsx
import React, { useEffect, useState } from 'react';
import QuestionItem from './QuestionItem';
import './FAQPage.css';

const questions = [
    {
        question: '資工系主要學什麼？',
        answer: '資工系會學習程式設計、資料結構、人工智慧（AI）、網路技術、系統設計等核心知識，這些技能可以應用在網站開發、APP 製作、遊戲設計、AI 模型訓練等領域。',
    },
    {
        question: '學校有宿舍嗎？怎麼申請？',
        answer: '有的！臺東大學提供新生優先住宿，申請流程會在放榜後由學校公告。宿舍配有冷氣、書桌、陽台等設施，生活機能便利。',
    },
    {
        question: '一定要會寫程式才讀得來嗎？',
        answer: '完全不需要！課程會從零開始教學，許多同學入學時不會寫程式，只要你有興趣、肯學習，就能一步步跟上進度。',
    },
    {
        question: '臺東生活開銷高嗎？',
        answer: '比起台北等西部城市便宜很多，吃住花費低，加上環境清幽、空氣好，是個適合專心學習的好地方。',
    },
    {
        question: '有哪些實作機會或競賽可以參加？',
        answer: '系上有專題課程、程式競賽，也鼓勵參加 CPE、ICPC、TOPC、NCPC 等全國級比賽，許多學長姐都有獲得優異成績，是累積實力和作品集的好機會。',
    },
    {
        question: '系上畢業有什麼要求？',
        answer: '資工系畢業時需完成「畢業專題」，這是訓練你整合所學與實作能力的重要任務，對於未來升學或求職都非常有幫助。',
    },
    {
        question: '學校交通方便嗎？有公車或接駁嗎？',
        answer: '可以搭乘 8129 公車前往市區，大約一小時一班，算是還可以。不過由於學校附近比較荒涼，建議有機車會更方便。',
    },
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
