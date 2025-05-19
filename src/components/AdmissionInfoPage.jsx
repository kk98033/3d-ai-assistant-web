// src/components/AdmissionInfoPage.jsx
import React, { useState } from 'react';
import './FlowPage.css';
import './CampusLifePage.css';
import AskAIButton from './AskAIButton';
import InfoBlock from './InfoBlock';

const AdmissionInfoPage = ({ onBack, onAskAI }) => {
    const [activeTab, setActiveTab] = useState('curriculum');
    const [displayedTab, setDisplayedTab] = useState('curriculum');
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
            case 'curriculum':
                return (
                    <InfoBlock
                        title="🎓 系上課程"
                        askQuery="使用工具簡短的介紹台東大學資工系系上課程"
                        onBack={onBack}
                        onAskAI={onAskAI}
                        blocks={[
                            {
                                type: 'paragraph',
                                content: '國立臺東大學資訊工程學系的課程設計，融合理論與實務，重視學生的邏輯思維、創新能力與技術實作能力。'
                            },
                            {
                                type: 'paragraph',
                                content: '📐 課程架構總覽'
                            },
                            {
                                type: 'table',
                                headers: ['類別', '學分數', '說明'],
                                rows: [
                                    ['通識教育課程', '28 學分', '由通識中心開設，涵蓋人文、社會與自然科學等領域。'],
                                    ['院共同課程', '9 學分', '含微積分（一、二）與程式設計（一），建立數理與程式基礎。'],
                                    ['系核心課程', '71 學分', '包含基礎模組、核心模組與至少一組專業模組。'],
                                    ['自由選修', '20 學分', '可修讀跨領域模組、雙主修、副修、自主學習等課程。']
                                ]
                            },
                            {
                                type: 'list',
                                items: [
                                    '🧱 系專業課程模組（至少修滿其中一組達 24 學分，亦可混合修習）：',
                                    '🔹 軟體設計與應用模組：物件導向程式設計、資料庫系統、機器學習、人工智慧導論、遊戲程式設計、平行運算 等',
                                    '🔹 網路通訊與應用模組：無線網路、網路規劃與管理、駭客攻防技術、雲端運算、行動裝置程式設計 等',
                                    '🔹 嵌入式系統與應用模組：微處理機系統、FPGA 設計、嵌入式作業系統、軟硬體共同設計、IoT 應用實作 等',
                                    '📚 修課提醒與特色：',
                                    '✅ 理論與實作並重：課程多搭配實驗或專題，加強實作經驗。',
                                    '✅ 擋修規定清楚：如「程式設計(一) ≥ 50 分」才能修「程式設計(二)」。',
                                    '✅ 彈性學習路徑：學生可依興趣選擇不同模組、跨領域課程，或申請輔系與雙主修。'
                                ]
                            }
                        ]}
                    />
                );
            case 'map':
                return (
                    <InfoBlock
                        title="🗺️ 課程地圖"
                        askQuery="使用工具簡短的介紹台東大學資工系課程地圖"
                        modalOpen={modalOpen}
                        setModalOpen={setModalOpen}
                        onBack={onBack}
                        onAskAI={onAskAI}
                        blocks={[
                            {
                                type: 'paragraph',
                                content: '這張圖是臺東大學資工系的課程地圖，將四年課程依學期與類別清楚分類，共分為六大類：院與系必修、基礎組、核心組，以及三個應用模組（軟體設計、網路通訊、嵌入式系統）。'
                            },
                            {
                                type: 'paragraph',
                                content: '臺東大學資訊工程學系課程規劃包含三個專業模組，學生可依興趣選修並修滿 24 學分完成模組學習。這些模組強調實務應用與專業技能的培養，幫助學生建立職涯方向。'
                            },
                            {
                                type: 'image',
                                src: '/images/AdmissionInfoPage/137053265.jpg',
                                alt: '臺東大學資工系課程地圖'
                            },
                            {
                                type: 'list',
                                items: [
                                    '🔹 軟體設計與應用模組：涵蓋程式設計、資料庫、人工智慧、影像處理等課程，培養學生在軟體開發、資料分析與 AI 應用等領域的實作能力。',
                                    '🔹 網路通訊與應用模組：著重於網路架構、資訊安全、雲端與行動通訊等技術，適合對資安、網管及網路系統開發有興趣的學生。',
                                    '🔹 嵌入式系統與應用模組：聚焦在微處理器、FPGA、物聯網與軟硬整合設計，培養學生設計智慧裝置與嵌入式應用的能力，廣泛應用於自動化與智慧科技領域。'
                                ]
                            }
                        ]}
                    />
                );
            case 'exam':
                return (
                    <InfoBlock
                        title="💻 程式能力與檢定"
                        askQuery="使用工具簡短的介紹一下台東大學的程式檢定與比賽"
                        onBack={onBack}
                        onAskAI={onAskAI}
                        blocks={[
                            {
                                type: 'paragraph',
                                content: '本系鼓勵學生透過各項程式能力檢定與競賽提升實戰力，無論是初學者還是高手，都能找到適合的挑戰方向。'
                            },
                            {
                                type: 'paragraph',
                                content: '以下依照難度分為初級、中級與進階，協助學生規劃學習路徑。'
                            },
                            {
                                type: 'list',
                                items: [
                                    '🟢 初級：',
                                    '🔸 ITSA 能力檢定（初級、中級）：台灣的程式能力測驗，支援 C/C++、Python，題目基礎實用。',
                                    '🔸 CPE（Certified Programming Exam）：台灣常見的演算法能力檢定，有基礎與進階題目，練習 UVa 題庫即可應試。',
                                    '🔸 TQC+ 程式語言認證：適合初學者的中文檢定，主打 Python、C/C++、Java 等。'
                                ]
                            },
                            {
                                type: 'list',
                                items: [
                                    '🟡 中級（有基礎可挑戰）：',
                                    '🔸 NCPC（全國大專程式競賽）：國內校際競賽，題型類似 CPE，但更實戰化，團隊參賽。',
                                    '🔸 TOPC（Taiwan Online Programming Contest）：線上團隊競賽，考驗解題速度與合作能力，類似 ICPC 預備賽。'
                                ]
                            },
                            {
                                type: 'list',
                                items: [
                                    '🔴 進階（高手挑戰區）：',
                                    '🔸 ICPC（國際大學程式競賽）：世界級賽事，考驗團隊合作與高強度演算法能力，是程式競賽頂點。',
                                    '🔸 Kaggle 競賽：資料科學與機器學習國際競賽平台，評比模型準確度與創意，國內外大學生常參加。'
                                ]
                            },
                            {
                                type: 'list',
                                items: [
                                    '📌 建議策略：',
                                    '✅ 初學者：先從 ITSA、CPE 開始，建立基礎語法與邏輯。',
                                    '✅ 進階者：挑戰 NCPC、TOPC，嘗試團隊解題。',
                                    '✅ 高手／求職／研究所準備者：挑戰 ICPC、AIdea、Kaggle，強化競賽經歷與履歷亮點。'
                                ]
                            }
                        ]}
                    />
                );
            case 'teacher':
                return (
                    <InfoBlock
                        title="📚 教師與學習資源"
                        askQuery="使用工具簡短的介紹一下台東大學資工系的教師與學習資源"
                        onBack={onBack}
                        onAskAI={onAskAI}
                        blocks={[
                            {
                                type: 'paragraph',
                                content: '國立臺東大學資訊工程學系擁有一支實務與學術兼備的師資團隊，涵蓋嵌入式系統、人工智慧、影像處理、資安與雲端應用等多元研究領域。'
                            },
                            {
                                type: 'list',
                                items: [
                                    '✅ 專業師資涵蓋 AI、資安、物聯網、嵌入式系統、影像處理等領域。',
                                    '✅ 鼓勵學生參與專題研究、創新競賽與產學合作。',
                                    '✅ 系上備有電腦教室、創客空間、雲端實驗室等學習資源。'
                                ]
                            },
                            {
                                type: 'table',
                                headers: ['姓名', '職稱', '專長', '分機', 'E-mail'],
                                rows: [
                                    ['賴盈勳', '教授兼系主任', '嵌入式系統應用、物聯網嵌入式技術、雲端運算暨多媒體研究服務', '6200, 6210', 'yhlai@nttu.edu.tw'],
                                    ['張耀中', '教授兼研發長', '資訊網路安全、行動通訊網路、智慧物聯網', '6220', 'ycc@nttu.edu.tw'],
                                    ['范揚興', '教授兼資訊網路組組長', '嵌入式系統、FPGA系統設計', '6215', 'yhfan@nttu.edu.tw'],

                                    ['楊弘章', '副教授', '影像處理、圖像識別、資訊檢索', '6218', 'hcyang@nttu.edu.tw'],
                                    ['李俊堅', '副教授', '系統模擬、程式設計、作業系統', '6216', 'jjli@nttu.edu.tw'],
                                    ['吳信德', '副教授兼國際事務中心主任', '區塊鏈、資安、AI、語音壓縮、行動通訊', '6222', 'wuhsinte@nttu.edu.tw'],

                                    ['陳明僑', '助理教授', '無線感測網路、車載網路', '6213', 'joechen@nttu.edu.tw'],
                                    ['蔡駿逸', '助理教授', '嵌入式作業系統、數位家庭應用', '6221', 'cytsai@nttu.edu.tw'],
                                    ['王忍成', '助理教授', '資通安全、無線網路、普及計算', '6217', 'rcwang@nttu.edu.tw'],
                                    ['徐位文', '助理教授兼課務組組長', '醫學影像分析、智慧醫療資安', '6223', 'weiwenhsu@nttu.edu.tw'],
                                    ['胡舉軍', '助理教授', '程式設計、演算法、平行計算', '6219', 'jjhu@nttu.edu.tw'],
                                    ['吳亦軒', '助理教授', '醫療資訊、人工智慧、物聯網', '6212', 'yswu@nttu.edu.tw'],

                                    ['林奇福（福哥）', '行政助理', '電腦組裝維修、品管工程、系統測試', '089-517558 / 318855#6201', 'chifu@nttu.edu.tw']
                                ]
                            }
                        ]}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className={`page-container ${modalOpen ? 'no-scroll' : ''}`}>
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