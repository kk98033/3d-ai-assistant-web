// src\components\MainApp.jsx
import React, { useEffect, useState, useRef } from 'react';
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
import io from 'socket.io-client';

const socket = io('http://210.240.160.29:6969');
window.socket = socket;

function MainApp() {
    const { isLoading, showLoading, hideLoading } = useLoading();
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [activePage, setActivePage] = useState(null);
    const { addMessage, cycleBackgroundImage } = useChat();
    const { currentVrmRef, loadAnimation, loadVRMAnimation } = useVRM();
    const [showInput, setShowInput] = useState(false);
    const [inputText, setInputText] = useState('');
    const [showFullscreenPrompt, setShowFullscreenPrompt] = useState(false);
    const [thinkingMessage, setThinkingMessage] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const [toolSteps, setToolSteps] = useState([]);
    const audioChunksRef = useRef([]);

    useEffect(() => {
        socket.on('thinking_status', (msg) => {
            console.log('is thinking')
            setIsThinking(true);
            setThinkingMessage(msg);
        });

        socket.on('bot_response', (data) => {
            console.log(data)
            setIsThinking(false);
            setThinkingMessage('');
            addMessage(data.text, 'bot');
            setToolSteps(data.tools_used || []);
        });

        socket.on('audio_stream', (chunk) => {
            audioChunksRef.current.push(chunk);
        });

        socket.on('audio_done', () => {
            const blob = new Blob(audioChunksRef.current, { type: 'audio/ogg' });
            const audioUrl = URL.createObjectURL(blob);
            syncMouthAnimation(audioUrl, currentVrmRef.current, loadAnimation, loadVRMAnimation);
            const audio = new Audio(audioUrl);
            audio.play();
            audioChunksRef.current = [];

            // 停止顯示「思考中...」
            setIsThinking(false);
            setThinkingMessage('');
        });

        return () => {
            socket.off('thinking_status');
            socket.off('bot_response');
            socket.off('audio_stream');
            socket.off('audio_done');
        };
    }, [addMessage, currentVrmRef, loadAnimation, loadVRMAnimation]);

    useEffect(() => {
        const checkFullscreenState = () => {
            const isInFullscreen =
                document.fullscreenElement ||
                document.webkitFullscreenElement ||
                document.mozFullScreenElement ||
                document.msFullscreenElement;

            const wantsFullscreen = localStorage.getItem('fullscreenIntent') === 'true';
            if (wantsFullscreen && !isInFullscreen) {
                setShowFullscreenPrompt(true);
            } else {
                setShowFullscreenPrompt(false);
            }
        };

        checkFullscreenState();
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

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'i') {
                setShowInput(prev => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleInputKeyDown = (e) => {
        if (e.key === 'Enter' && inputText.trim()) {
            sendTextQueryToAI(inputText.trim());
            setInputText('');
            setShowInput(false);
        }
    };

    const sendTextQueryToAI = (query) => {
        showLoading();
        addMessage(query, 'user');
        socket.emit('text_chat', { text: query });
        hideLoading();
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
            {activePage && <div className="overlay-page">{renderPage()}</div>}
            {isLoading && <LoadingOverlay show={isLoading} />}
            <button onClick={toggleFullScreen} className="fullscreen-toggle">
                {isFullScreen ? <FaCompress size={20} /> : <FaExpand size={20} />}
            </button>

            <div className="vrm-container">
                <AssistantUI
                    onNavigate={setActivePage}
                    onAskAI={sendTextQueryToAI}
                    isThinking={isThinking}
                />
            </div>

            <VRMViewer />
            <ChatBox
                isThinking={isThinking}
                thinkingMessage={thinkingMessage}
                toolSteps={toolSteps}
            />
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
