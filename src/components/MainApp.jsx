// src/components/MainApp.jsx
import React, { useEffect, useState } from 'react';
import { FaExpand, FaCompress } from 'react-icons/fa';
import VRMViewer from './VRMViewer';
import ChatBox from './ChatBox';
import BottomBar from './BottomBar';
import LoadingOverlay from './LoadingOverlay';
import { useLoading } from './LoadingContext';
import './MainApp.css';
import FAQPage from './FAQPage';
import FlowPage from './AdmissionInfoPage';
import CampusLifePage from './CampusLifePage';
import AssistantUI from './AssistantUI';
import AdmissionInfoPage from './AdmissionInfoPage';
import { AnimationSystem } from '../utils/AnimationSystem';
import { useChat } from '../context/ChatContext';
import { useVRM } from '../context/VRMContext';
import { syncMouthAnimation } from '../utils/syncMouthAnimation';

function MainApp() {
    const { isLoading } = useLoading();
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [activePage, setActivePage] = useState(null);

    const { addMessage, cycleBackgroundImage } = useChat();
    const { currentVrmRef, loadAnimation, loadVRMAnimation } = useVRM();
    const { showLoading, hideLoading } = useLoading(); // 控制 Loading 動畫

    const [showInput, setShowInput] = useState(false);
    const [inputText, setInputText] = useState('');

    const [showFullscreenPrompt, setShowFullscreenPrompt] = useState(false);

    useEffect(() => {
        const checkFullscreenState = () => {
            const isInFullscreen =
                document.fullscreenElement ||
                document.webkitFullscreenElement ||
                document.mozFullScreenElement ||
                document.msFullscreenElement;

            const wantsFullscreen = localStorage.getItem('fullscreenIntent') === 'true';

            // 只有「曾經表示想要全螢幕」且「目前不是全螢幕」才提示
            if (wantsFullscreen && !isInFullscreen) {
                setShowFullscreenPrompt(true);
            } else {
                setShowFullscreenPrompt(false);
            }
        };

        // 初次進入時檢查
        checkFullscreenState();

        // 綁定全螢幕變化事件
        document.addEventListener('fullscreenchange', checkFullscreenState);
        document.addEventListener('webkitfullscreenchange', checkFullscreenState);
        document.addEventListener('mozfullscreenchange', checkFullscreenState);
        document.addEventListener('msfullscreenchange', checkFullscreenState);

        return () => {
            document.removeEventListener('fullscreenchange', checkFullscreenState);
            document.removeEventListener('webkitfullscreenchange', checkFullscreenState);
            document.removeEventListener('mozfullscreenchange', checkFullscreenState);
            document.removeEventListener('msfullscreenchange', checkFullscreenState);
        };
    }, []);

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
            localStorage.setItem('fullscreenIntent', 'true');
        } else {
            document.exitFullscreen?.();
            localStorage.removeItem('fullscreenIntent');
        }
    };

    // 監聽 i 鍵顯示/隱藏輸入框
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'i') {
                setShowInput(prev => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // 處理輸入送出
    const handleInputKeyDown = (e) => {
        if (e.key === 'Enter' && inputText.trim()) {
            sendTextQueryToAI(inputText.trim());
            setInputText('');
            setShowInput(false);
        }
    };

    const sendTextQueryToAI = async (query) => {
        showLoading();
        try {
            const response = await fetch("/text_chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    text: query,
                    generate_audio: true,
                    tts_service: "local"
                })
            });

            const data = await response.json();

            const responseText = data.response;
            const base64Audio = data.audio; // 這是後端給的 base64 字串

            let audioUrl = null;

            // 如果有音訊就轉成 Blob URL
            if (base64Audio) {
                const audioBlob = new Blob(
                    [Uint8Array.from(atob(base64Audio), c => c.charCodeAt(0))],
                    { type: "audio/wav" }
                );
                audioUrl = URL.createObjectURL(audioBlob);
            }

            // 加入訊息
            addMessage(query, "user");
            addMessage(responseText, "bot");

            // 撥放動畫 & 語音
            if (audioUrl) {
                syncMouthAnimation(audioUrl, currentVrmRef.current, loadAnimation, loadVRMAnimation);
            }

            // 執行特定動畫條件
            if (responseText.includes("幫你轉換背景")) {
                cycleBackgroundImage();
                const animationSystem = new AnimationSystem(loadAnimation, loadVRMAnimation);
                animationSystem.playStartWithIdleAndSpecialAnimations();
            }

        } catch (error) {
            console.error("❌ AI 查詢失敗:", error.message);
        } finally {
            hideLoading();
        }
    };


    const renderPage = () => {
        switch (activePage) {
            case 'faq':
                return <FAQPage onBack={() => setActivePage(null)} onAskAI={sendTextQueryToAI} />;
            case 'flow':
                return <AdmissionInfoPage onBack={() => setActivePage(null)} onAskAI={sendTextQueryToAI} />;
            case 'campus':
                return <CampusLifePage onBack={() => setActivePage(null)} onAskAI={sendTextQueryToAI} />;
            default:
                return null;
        }
    };

    return (
        <div className="App">
            {activePage && (
                <div className="overlay-page">
                    {renderPage()}
                </div>
            )}

            {isLoading && <LoadingOverlay show={isLoading} />}
            <button onClick={toggleFullScreen} className="fullscreen-toggle">
                {isFullScreen ? <FaCompress size={20} /> : <FaExpand size={20} />}
            </button>

            <div className="vrm-container">
                <AssistantUI onNavigate={setActivePage} onAskAI={sendTextQueryToAI} />
            </div>

            <VRMViewer />
            <ChatBox />

            <BottomBar />

            {showInput && (
                <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={handleInputKeyDown}
                    placeholder="輸入訊息後按 Enter"
                    style={{
                        position: 'fixed',
                        bottom: '80px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 2000,
                        width: '60%',
                        padding: '12px 20px',
                        fontSize: '18px',
                        borderRadius: '8px',
                        border: '1px solid #ccc',
                        backgroundColor: 'rgba(255,255,255,0.95)',
                    }}
                />
            )}

            {showFullscreenPrompt && (
                <div
                    className="fullscreen-prompt"
                    onClick={() => {
                        document.documentElement.requestFullscreen?.();
                        localStorage.removeItem('fullscreenIntent');
                        setShowFullscreenPrompt(false);
                    }}
                >
                    點擊即可初始化助理<br />
                </div>
            )}
        </div>
    );
}

export default MainApp;