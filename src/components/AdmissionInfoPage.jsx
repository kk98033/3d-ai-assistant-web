// src/components/AdmissionInfoPage.jsx
import React, { useState } from 'react';
import './FlowPage.css';
import './CampusLifePage.css';
import AskAIButton from './AskAIButton';

const AdmissionInfoPage = ({ onBack, onAskAI }) => {
    const [activeTab, setActiveTab] = useState('curriculum');
    const [displayedTab, setDisplayedTab] = useState('curriculum');
    const [transitioning, setTransitioning] = useState(false);

    const switchTab = (tab) => {
        if (tab === activeTab) return;
        setTransitioning(true);
        setTimeout(() => {
            setDisplayedTab(tab);
            setTransitioning(false);
        }, 300);
        setActiveTab(tab);
    };

    const renderContent = () => {
        switch (displayedTab) {
            case 'curriculum':
                return (
                    <div className="content-box">
                        <h2>🎓 系上課程</h2>
                        <ul>
                            <li>核心必修：程式設計、資料結構、演算法、作業系統、資料庫系統等</li>
                            <li>進階課程：人工智慧、機器學習、雲端運算、大數據處理等</li>
                            <li>課程皆結合理論與實作，鼓勵專題探索與跨領域學習</li>
                        </ul>
                        <AskAIButton query="系上課程" onClick={(query) => {
                            onBack?.();
                            // onAskAI?.(query);
                            // 等 300ms（和你 transition 的時間一樣），再呼叫 AI
                            setTimeout(() => {
                                onAskAI?.(query);
                            }, 300);
                        }} />
                    </div>
                );
            case 'map':
                return (
                    <div className="content-box">
                        <h2>🗺️ 課程地圖</h2>
                        <ul>
                            <li>按年級劃分核心課程與建議修課順序</li>
                            <li>協助學生規劃專業學習路徑</li>
                            <li>圖示化呈現基礎、進階、應用課程之關聯</li>
                        </ul>
                        <AskAIButton query="課程地圖" onClick={(query) => {
                            onBack?.();
                            onAskAI?.(query);
                        }} />
                    </div>
                );
            case 'exam':
                return (
                    <div className="content-box">
                        <h2>💻 程式能力與檢定</h2>
                        <ul>
                            <li>鼓勵參加資訊相關競賽如 APCS、全國大專校院專題競賽</li>
                            <li>推動修習程式能力檢定課程與實務演練</li>
                            <li>提供 Python、C++ 等語言能力提升資源</li>
                        </ul>
                        <AskAIButton query="程式檢定與比賽" onClick={(query) => {
                            onBack?.();
                            onAskAI?.(query);
                        }} />
                    </div>
                );
            case 'teacher':
                return (
                    <div className="content-box">
                        <h2>📚 教師與學習資源</h2>
                        <ul>
                            <li>專業師資涵蓋 AI、資安、物聯網、遊戲開發等領域</li>
                            <li>提供學生參與專題研究、創新競賽的機會</li>
                            <li>系上備有電腦教室、創客空間等學習場域</li>
                        </ul>
                        <AskAIButton query="教師與學習資源" onClick={(query) => {
                            onBack?.();
                            onAskAI?.(query);
                        }} />
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="page-container">
            <button onClick={onBack} className="back-button">← 返回</button>
            <h1 className="page-title">系所介紹</h1>

            <div className="tab-buttons">
                <button className={`tab-button ${activeTab === 'curriculum' ? 'active' : ''}`} onClick={() => switchTab('curriculum')}>
                    🎓 系上課程
                </button>
                <button className={`tab-button ${activeTab === 'map' ? 'active' : ''}`} onClick={() => switchTab('map')}>
                    🗺️ 課程地圖
                </button>
                <button className={`tab-button ${activeTab === 'exam' ? 'active' : ''}`} onClick={() => switchTab('exam')}>
                    💻 程式能力與檢定
                </button>
                <button className={`tab-button ${activeTab === 'teacher' ? 'active' : ''}`} onClick={() => switchTab('teacher')}>
                    📚 教師與學習資源
                </button>
            </div>

            <div className={`content-transition ${transitioning ? 'fade-out' : 'fade-in'}`}>
                {renderContent()}
            </div>
        </div>
    );
};

export default AdmissionInfoPage;