import React from 'react';
import './FAQPage.css';
import AskAIButton from './AskAIButton';
const QuestionItem = ({ question, answer, isOpen, onBack, onAskAI, onToggle, index }) => {
    return (
        <div className="faq-item" onClick={() => onToggle(index)}>
            <div className="faq-question">
                <div className="q-icon">Q</div>
                <div className="q-text">{question}</div>
                <div className="q-arrow">{isOpen ? '▾' : '▸'}</div>
            </div>

            <div className={`faq-answer-wrapper ${isOpen ? 'open opening' : ''}`}>
                <div className="faq-answer">
                    <div className="a-icon">A</div>
                    <div className="a-text">{answer}</div>

                    {isOpen && (
                        <div className="faq-ai-button-wrapper">
                            {console.log(question)}

                            <AskAIButton query={question} onClick={(query, e) => {
                                e?.stopPropagation();
                                onBack?.();
                                onAskAI?.(query);
                            }} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default QuestionItem;