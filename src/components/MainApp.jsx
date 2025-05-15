// src/components/MainApp.jsx
import React, { useEffect, useState } from 'react';
import { FaExpand, FaCompress } from 'react-icons/fa';
import VRMViewer from './VRMViewer';
import ChatBox from './ChatBox';
import BottomBar from './BottomBar';
import QuickQuestions from './QuickQuestions';
import { useLoading } from './LoadingContext';
import LoadingOverlay from './LoadingOverlay';
import '../App.css';

function MainApp() {
    const { isLoading } = useLoading();
    const [isFullScreen, setIsFullScreen] = useState(false);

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

    return (
        <div className="App">
            {isLoading && <LoadingOverlay show={isLoading} />}
            <button onClick={toggleFullScreen} className="fullscreen-toggle">
                {isFullScreen ? <FaCompress size={20} /> : <FaExpand size={20} />}
            </button>
            <VRMViewer />
            <ChatBox />
            {/* <QuickQuestions /> */}
            <BottomBar />
        </div>
    );
}

export default MainApp;
