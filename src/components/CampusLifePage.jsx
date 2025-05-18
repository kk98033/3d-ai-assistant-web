// src/components/CampusLifePage.jsx
import React, { useState } from 'react';
import './FlowPage.css';
import './CampusLifePage.css';
import AskAIButton from './AskAIButton';

const CampusLifePage = ({ onBack, onAskAI }) => {
    const [activeTab, setActiveTab] = useState('dorm');
    const [displayedTab, setDisplayedTab] = useState('dorm');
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
            case 'dorm':
                return (
                    <div className="content-box">
                        <h2>🏠 住宿資訊</h2>
                        <ul>
                            <li>校內宿舍提供四人房，每人每學期約 7,000 元</li>
                            <li>附設冷氣、網路、洗衣設備，需事先申請抽籤</li>
                            <li>校外租屋區集中於中興路、體育館附近，月租約 4,000~7,000 元</li>
                        </ul>
                        <AskAIButton query="住宿資訊" onClick={(query) => {
                            onBack?.();
                            onAskAI?.(query);
                        }} />
                    </div>
                );
            case 'food':
                return (
                    <div className="content-box">
                        <h2>🍱 學餐資訊</h2>
                        <ul>
                            <li>學生餐廳營業時間：週一至週五 11:00~14:00、17:00~19:00</li>
                            <li>餐點種類：便當、素食、快餐、飲料等</li>
                            <li>附近美食：校門口鹹酥雞、阿姨飲料店、火鍋店、全家福便當</li>
                        </ul>
                        <AskAIButton query="學餐資訊" onClick={(query) => {
                            onBack?.();
                            onAskAI?.(query);
                        }} />
                    </div>
                );
            case 'transport':
                return (
                    <div className="content-box">
                        <h2>🚌 交通資訊</h2>
                        <ul>
                            <li>從臺東車站搭計程車至校本部約 15 分鐘</li>
                            <li>市區公車：搭乘 8129、8131 路線至學校</li>
                            <li>騎車通勤：校園內設有機車停車場，機車位充足</li>
                        </ul>
                        <AskAIButton query="交通資訊" onClick={(query) => {
                            onBack?.();
                            onAskAI?.(query);
                        }} />
                    </div>
                );
            case 'map':
                return (
                    <div className="content-box">
                        <h2>🗺️ 校園導覽地圖</h2>
                        <ul>
                            <li>行政大樓：學生事務處、註冊組、系辦公室集中處</li>
                            <li>圖資大樓：圖書館、自習室、電腦教室</li>
                            <li>教學大樓：大多數通識課程與專業課程地點</li>
                            <li>體育館：包含籃球場、桌球室與健身房</li>
                        </ul>
                        <AskAIButton query="校園導覽地圖" onClick={(query) => {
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
            <h1 className="page-title">校園生活資訊</h1>

            <div className="tab-buttons">
                <button className={`tab-button ${activeTab === 'dorm' ? 'active' : ''}`} onClick={() => switchTab('dorm')}>
                    🏠 住宿資訊
                </button>
                <button className={`tab-button ${activeTab === 'food' ? 'active' : ''}`} onClick={() => switchTab('food')}>
                    🍱 學餐資訊
                </button>
                <button className={`tab-button ${activeTab === 'transport' ? 'active' : ''}`} onClick={() => switchTab('transport')}>
                    🚌 交通資訊
                </button>
                <button className={`tab-button ${activeTab === 'map' ? 'active' : ''}`} onClick={() => switchTab('map')}>
                    🗺️ 校園導覽地圖
                </button>
            </div>

            <div className={`content-transition ${transitioning ? 'fade-out' : 'fade-in'}`}>
                {renderContent()}
            </div>
        </div>
    );
};

export default CampusLifePage;