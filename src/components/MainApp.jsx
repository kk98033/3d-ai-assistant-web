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
// const socket = io('http://192.168.0.233:6969');
window.socket = socket;

function MainApp() {
    const { isLoading, showLoading, hideLoading } = useLoading();
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [activePage, setActivePage] = useState(null);
    const { addMessage, cycleBackgroundImage, updateLastAIMessage } = useChat();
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
            console.log('[debug socket] bot_response: ', data)
            setIsThinking(false);
            setThinkingMessage('');
            // addMessage(data.text, 'bot');
            // setToolSteps(data.tools_used || []);
        });

        socket.on('thought_step', (data) => {
            console.log('[debug socket] thought_step: ', data);
        
            let finalText = '';
            if (data.thought) {
                finalText += `Thought: ${data.thought}\n`;
            }
            // finalText += `Action: ${data.action}\n`;
            // finalText += `Action Input: ${JSON.stringify(data.tool_input)}\n`;
            finalText += `參考資料：${data.observation}`;  // 加上「參考資料：」標籤
        
            addMessage(finalText, 'ai', 'thought_bundle');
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
            socket.off('thought_step');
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
            // sendTextQueryToAI(inputText.trim());
            sendTextQueryToAI_Stream(inputText.trim());

            setInputText('');
            setShowInput(false);
        }
    };

    const sendTextQueryToAI = (query) => {
        sendTextQueryToAI_Stream(query);
        // console.log('[DEBBUG] query')
        // // addMessage(query, 'user');
        // socket.emit('text_chat', { text: query });
        // showLoading();
        // addMessage(query, 'user', 'user_question');
        // hideLoading();
    };

    const sendTextQueryToAI_Stream = (query) => {
        // 新增使用者訊息
        addMessage(query, 'user', 'user_question');
    
        // 新增 AI 空白訊息並取得 timestamp
        // const aiTimestamp = addMessage('', 'ai', 'ai_response');
    
        // let streamedResponse = '';
    
        let streamedResponse = '';
        let aiTimestamp = null;
        let inCodeBlock = false;

        socket.off('partial_response');
    
        socket.on('partial_response', (data) => {
            const rawText = data.text;
        
            if (rawText.includes('```')) {
                const parts = rawText.split('```');
        
                parts.forEach((part, idx) => {
                    const cleanedPart = part.replace(/`/g, ''); // 實際顯示前移除所有 `
        
                    if (idx % 2 === 0) {
                        // 普通段落
                        if (aiTimestamp === null) {
                            aiTimestamp = addMessage(cleanedPart, 'ai', 'ai_response');
                            streamedResponse = cleanedPart;
                        } else {
                            streamedResponse += cleanedPart;
                            updateLastAIMessage(streamedResponse, aiTimestamp);
                        }
                    } else {
                        // 新開 code block 段落
                        inCodeBlock = !inCodeBlock;
                        aiTimestamp = addMessage(cleanedPart, 'ai', 'ai_response');
                        streamedResponse = cleanedPart;
                    }
                });
            } else {
                // 沒有 ```，就續寫目前聊天框
                const cleanedText = rawText.replace(/`/g, '');  // 實際顯示前移除所有 `
        
                if (aiTimestamp === null) {
                    aiTimestamp = addMessage(cleanedText, 'ai', 'ai_response');
                    streamedResponse = cleanedText;
                } else {
                    streamedResponse += cleanedText;
                    updateLastAIMessage(streamedResponse, aiTimestamp);
                }
            }
        });
        
        
    
        socket.once('bot_response', () => {
            setIsThinking(false);
            setThinkingMessage('');
        });
    
        socket.emit('text_chat_stream', { text: query });
    };
    
    
    // const updateLastAIMessage = (newText) => {
    //     setMessages((prevMessages) => {
    //         const updatedMessages = [...prevMessages];
    //         const lastIndex = updatedMessages.map(m => m.role).lastIndexOf('ai');
    //         if (lastIndex !== -1) {
    //             updatedMessages[lastIndex].text = newText;
    //         }
    //         return updatedMessages;
    //     }); 
    // }; 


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
