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
import FlowPage from './FlowPage';
import CampusLifePage from './CampusLifePage';
import AssistantUI from './AssistantUI';

function MainApp() {
    const { isLoading } = useLoading();
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [activePage, setActivePage] = useState(null); // ✅ 控制顯示哪個子頁面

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

    const renderPage = () => {
        switch (activePage) {
            case 'faq':
                return <FAQPage onBack={() => setActivePage(null)} />;
            case 'flow':
                return <FlowPage onBack={() => setActivePage(null)} />;
            case 'campus':
                return <CampusLifePage onBack={() => setActivePage(null)} />;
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
                <AssistantUI onNavigate={setActivePage} />
            </div>

            <VRMViewer />
            <ChatBox />

            <BottomBar />
        </div>
    );
}

export default MainApp;