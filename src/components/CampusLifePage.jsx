// src/components/CampusLifePage.jsx
import React, { useState } from 'react';
import './FlowPage.css';
import './CampusLifePage.css';
import AskAIButton from './AskAIButton';
import InfoBlock from './InfoBlock';

const CampusLifePage = ({ onBack, onAskAI }) => {
    const [activeTab, setActiveTab] = useState('dorm');
    const [displayedTab, setDisplayedTab] = useState('dorm');
    const [transitioning, setTransitioning] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);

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
                    <InfoBlock
                        title="🏠 住宿資訊"
                        askQuery="使用工具簡短的介紹一下台東大學新生的住宿資訊"
                        modalOpen={modalOpen}
                        setModalOpen={setModalOpen}
                        onBack={onBack}
                        onAskAI={onAskAI}
                        blocks={[
                            {
                                type: 'paragraph',
                                content: '國立臺東大學提供兩棟學生宿舍供住宿生選擇，分別為【第一宿舍】與【第二宿舍】，皆為套房形式（獨立衛浴），提供冷氣、書桌、衣櫃、書架與曬衣陽台，營造舒適的學習與生活空間。'
                            },

                            { type: 'title', content: '🛏️ 第二宿舍（二宿）' },
                            {
                                type: 'paragraph',
                                content: '▸ 為臺東大學校本部自建之「健康宿舍」，實施晚間斷網與強制熄燈制度：：'
                            },
                            {
                                type: 'table',
                                headers: ['房型', '每學期住宿費', '備註'],
                                rows: [
                                    ['四人房', 'NT$10,125', '標準型式'],
                                    ['二人房', 'NT$15,750', '床位有限，抽籤決定']
                                ]
                            },
                            {
                                type: 'image',
                                src: '/images/CampusLifePage/二宿四人房.jpg',
                                alt: '二宿四人房'
                            },

                            {
                                type: 'list',
                                items: [
                                    '📌 特色規定：凌晨12點熄燈、凌晨1點斷網（考試期間除外）；無障礙寢室亦有提供。',
                                    '📌 公共設施：茶水間（含飲水機、冰箱、流理台）、洗衣間（含洗衣機、脫水機、烘衣機）、自修室與交誼廳（含書桌與討論桌）。',
                                    '📌 門禁管制：凌晨 12 點至上午 6 點（僅可刷卡進入），可提前申請早離卡辦理夜間外出。',
                                ]
                            },

                            { type: 'title', content: '🛏️ 第一宿舍（一宿）' },
                            {
                                type: 'paragraph',
                                content: '▸ 原為 BOT 民營宿舍，現由學校自營管理，提供三種房型：'
                            },
                            {
                                type: 'table',
                                headers: ['房型', '每學期住宿費', '備註'],
                                rows: [
                                    ['四人房', 'NT$10,125', '上下舖，空間寬敞'],
                                    ['二人房', 'NT$15,750', '床位數有限，抽籤決定'],
                                    ['單人房', 'NT$22,500', '限量提供，床組尺寸較大']
                                ]
                            },
                            {
                                type: 'paragraph',
                                content: '📌 公共設施：每層樓設有洗衣間（含洗衣機、脫水機、烘衣機）、A棟1樓設有交誼廳（含桌椅、公用電鍋）、每層配置飲水機與冰箱。'
                            },
                            {
                                type: 'paragraph',
                                content: '📌 門禁管制：時間為凌晨 1 點至上午 5 點（僅可刷卡進入），需提前至宿舍辦公室申請早離卡以便外出。'
                            },
                            {
                                type: 'image',
                                src: '/images/CampusLifePage/一宿四人房.jpg',
                                alt: '一宿四人房'
                            },

                            { type: 'title', content: '💡 住宿須知（共通）' },
                            {
                                type: 'list',
                                items: [
                                    '✅ 電費獨立計費，每房分開計算，學期末繳交。',
                                    '✅ 住宿保證金：NT$1,000，入住時繳納，若無違規與損壞可退還。',
                                    '✅ 違規事項依校方《宿舍管理辦法》處理，嚴禁抽菸、喝酒、擅自留宿外人、私接電器。',
                                    '✅ 累積違規點數 8 點以上將取消住宿權。',
                                    '',
                                    '🧳 自備項目：寢具（床墊尺寸：長198cm × 寬97cm）、網路線、延長線、盥洗與清潔用品。',
                                    '',
                                    '📷 寢室照片一覽（可至校方網站查詢圖片）：',
                                ]
                            },

                            { type: 'title', content: '📷 寢室照片一覽（可至校方網站查詢圖片）' },
                            {
                                type: 'list',
                                items: [
                                    '▸ 四人房：一宿、二宿四人房，含衛浴設施',
                                    '▸ 二人房：一宿、二宿雙人房，含衛浴設施',
                                    '▸ 單人房：限一宿提供',
                                    '▸ 無障礙房：二宿提供無障礙寢室與衛浴'
                                ]
                            }

                        ]}
                    />
                );
            case 'food':
                return (
                    <InfoBlock
                        title="🍱 學餐資訊"
                        askQuery="使用工具簡短的介紹台東大學的學餐資訊"
                        onBack={onBack}
                        onAskAI={onAskAI}
                        blocks={[
                            { type: 'paragraph', content: '國立臺東大學（知本校區）於學生宿舍區、行政大樓及教學區設有多間學餐與飲食店鋪，提供多元餐飲選擇，滿足學生日常所需。' },
                            {
                                type: 'image',
                                src: '/images/CampusLifePage/學餐全部.png',
                                alt: '學餐'
                            },
                            { type: 'list', items: ['📍 第一學生宿舍餐飲中心'] },
                            {
                                type: 'table',
                                headers: ['店名', '販售內容', '營業時間', '聯絡方式'],
                                rows: [
                                    ['台東佳舖便利商店', '生活用品、泡麵、微波食品、冷飲', '08:00–24:00（週末至 09:30 開始）', '0921-599-075'],
                                    ['天使麻辣滷味', '滷味、湯品，90 多種自由搭配', '11:30–13:00、17:00–21:00（週六休）', '517-937'],
                                    ['厚道商行', '飲料、奶茶、水果、飲料', '11:00–13:00（週末休）', '0905-817-827'],
                                    ['我家的店', '便當類', '11:00–13:00、16:30–20:30（週五至中午）', '0908-911-546'],
                                    ['ALOHA POKE’', '蔬食風味餐盒（poke、沙拉、燕麥飯）', '11:00–13:00（週五至中午）', '0909-955-545 LINE@'],
                                    ['小鐵匠廚房', '便當餐盒（豬/雞/排/素）', '11:00–14:00、17:00–20:00', '0907-292-117']
                                ]
                            },

                            { type: 'list', items: ['🍲 第一宿舍 A10 區域與行政大樓'] },
                            {
                                type: 'table',
                                headers: ['店名', '販售內容', '營業時間', '聯絡方式'],
                                rows: [
                                    ['東大賠務部', '早餐類', '06:30–14:00、17:00–20:00（週一至週五）', '518-003'],
                                    ['炒鬧食堂', '炒飯、燴飯、湯麵等', '11:00–14:00、16:30–20:30（週一至週五）', '0953-391-961'],
                                    ['鼎泰珍牛排館', '牛排、簡餐、飲品', '10:00–14:00、17:00–20:00（週末至 18:00）', '0933-626-695'],
                                    ['巴布阿甘飲食店', '牛肉麵、滷味、炒飯、鍋燒意麵等', '10:30–13:30、17:00–21:00（週末全天）', '517-518 / 510-168'],
                                    ['快美廉影印店', '影印、輸出、資料裝訂', '08:00–11:00、12:00–19:00（週一至週五）', '518-110']
                                ]
                            },

                            { type: 'list', items: ['🏫 行政大樓餐廳'] },
                            {
                                type: 'table',
                                headers: ['店名', '販售內容', '營業時間', '聯絡方式'],
                                rows: [
                                    ['采肖食坊', '超商、早餐、飲料、熟食便當', '07:30–14:00（週一至週五）', '—']
                                ]
                            },

                            { type: 'list', items: ['📚 教學區餐飲（人文學院）'] },
                            {
                                type: 'table',
                                headers: ['店名', '販售內容', '營業時間', '聯絡方式'],
                                rows: [
                                    ['鹿編獵風味料理', '原住民風味套餐（雞腿、飯、飲品）', '11:00–14:00（週一至週五）', '0976-220-302']
                                ]
                            },

                            { type: 'list', items: ['🏡 第二學生宿舍餐飲中心'] },
                            {
                                type: 'table',
                                headers: ['店名', '販售內容', '營業時間', '聯絡方式'],
                                rows: [
                                    ['東大健康茶飲', '各式手搖飲、果汁、熱飲、零食', '09:00–20:30（週六 10:30–19:00 / 週日 14:00–18:00）', '0926-685-602'],
                                    ['7-ELEVEN', '便利超商', '06:00–24:00（全年無休）', '518-145'],
                                    ['B3 招租中', '—', '—', '—'],
                                    ['饗饗食光美食', '鹽酥雞、飯麵、小火鍋', '08:00–13:00、16:30–19:00（週末早上）', '0960-771-020 / 0975-298-656'],
                                    ['妙軒早餐店', '早餐類', '06:00–13:00（週末公休）', '0912-759-332'],
                                    ['四海遊龍', '鍋貼、水餃', '11:00–19:00（週末休）', '517-918 / 0976-770-921']
                                ]
                            },
                        ]}
                    />
                );
            case 'transport':
                return (
                    <InfoBlock
                        title="🚍 交通資訊（知本校區）"
                        askQuery="使用工具簡短的介紹台東大學的交通資訊"
                        onBack={onBack}
                        onAskAI={onAskAI}
                        blocks={[
                            {
                                type: 'paragraph',
                                content: '台東大學知本校區位於台東縣卑南鄉，鄰近知本火車站與知本溫泉區，交通方式多元便利，提供特約計程車、公車、火車、飛機、自行開車與公共自行車等交通選擇。'
                            },
                            { type: 'title', content: '🚖 特約計程車' },
                            {
                                type: 'list',
                                items: ['本校與特約車隊合作，提供專屬學生及教職員的叫車服務，收費透明，支援無障礙車輛。']
                            },
                            {
                                type: 'image',
                                src: '/images/CampusLifePage/計程車.png',
                                alt: '計程車'
                            },
                            {
                                type: 'table',
                                headers: ['起訖地點', '費用', '夜間加成（22:00–06:00）'],
                                rows: [
                                    ['知本校區 ⇄ 知本火車站', 'NT$200', '+NT$50'],
                                    ['知本校區 ⇄ 台東火車站', 'NT$360', '+NT$100'],
                                    ['知本校區 ⇄ 台東機場／台東校區', 'NT$300', '+NT$100']
                                ]
                            },

                            { type: 'title', content: '🚌 公車' },
                            {
                                type: 'paragraph',
                                content: '搭乘東台灣客運 8129 號，經過台東轉運站、知本火車站、知本校區，直達知本溫泉區。班次充足、可使用電子票證付款。'
                            },
                            {
                                type: 'image',
                                src: '/images/CampusLifePage/公車時刻.png',
                                alt: '計程車'
                            },

                            { type: 'title', content: '🚆 火車' },
                            {
                                type: 'list',
                                items: [
                                    '‣ 知本火車站：距校約 6.5 公里，車程約 10 分鐘',
                                    '‣ 台東火車站：車程約 20 分鐘',
                                    '→ 建議搭配特約計程車或公車接駁進入校園。',
                                ]
                            },

                            { type: 'title', content: '✈️ 飛機' },
                            {
                                type: 'paragraph',
                                content: '台東機場距校約 20 分鐘，建議搭乘計程車前往校區。'
                            },

                            { type: 'title', content: '🚗 自行開車' },
                            {
                                type: 'list',
                                items: [
                                    '‣ 北上（花蓮方向）：沿台9線至東興村，過橋左轉大學路。',
                                    '‣ 南下（高雄方向）：沿台9線至東興村，右轉大學路。',
                                    '→ 進入大學路後直行約 5 分鐘可達校門口。',
                                ]
                            },

                            { type: 'title', content: '🚲 公共自行車（YouBike 2.0）' },
                            {
                                type: 'paragraph',
                                content: '(市區 <-> 臺東校區)'
                            },
                            {
                                type: 'list',
                                items: [
                                    '‣ 臺東市與知本地區皆設有站點，支援悠遊卡、LINE Pay、YouBike App 操作。',
                                    '‣ 可 24 小時無人租借，並支援甲地租乙地還，適合短距離通勤。'
                                ]
                            },
                        ]}
                    />
                );
            case 'map':
                return (
                    <InfoBlock
                        title="🗺️ 校園導覽地圖"
                        askQuery="使用工具簡短的介紹台東大學的住宿資訊"
                        onBack={onBack}
                        onAskAI={onAskAI}
                        modalOpen={modalOpen}
                        setModalOpen={setModalOpen}
                        blocks={[
                            { type: 'title', content: '校本部配置圖' },
                            {
                                type: 'image',
                                src: '/images/CampusLifePage/校本部配置圖.jpg',
                                alt: '校本部配置圖'
                            },
                            {
                                type: 'paragraph',
                                content: '這張圖為國立臺東大學校本部配置圖，清楚標示行政大樓、教學大樓、學生宿舍、圖資館及體育館等設施位置，方便新生與訪客快速熟悉校園環境。'
                            },
                            { type: 'title', content: '校園教室地圖' },
                            {
                                type: 'image',
                                src: '/images/CampusLifePage/學生會校園地圖.png',
                                alt: '校園教室地圖'
                            },
                            {
                                type: 'paragraph',
                                content: '這張圖為國立臺東大學校園教室地圖，由第十七屆學生會製作。'
                            }
                        ]}
                    />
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