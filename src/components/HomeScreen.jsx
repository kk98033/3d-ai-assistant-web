import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingOverlay from './LoadingOverlay';
import { FaCompass, FaExpand } from 'react-icons/fa';
import { useLoading } from './LoadingContext';
import ViewerUI from './ViewerUI';
import { useChat } from '../context/ChatContext';
import './HomeScreen.css'

const HomeScreen = () => {
    const navigate = useNavigate();

    const { isLoading } = useLoading();
    const [isFullScreen, setIsFullScreen] = useState(false);
    const { clearMessages } = useChat();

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

    const resetPage = () => {
        window.location.reload();
    };

    // 背景圖片邏輯
    const imageList = [
        '/images/main/1.JPG',
        '/images/main/2.gif',
        '/images/main/3.jpg',
        '/images/main/4.JPG',
        '/images/main/5.PNG',
        '/images/main/6.jpg',
    ];
    const [bgImageIndex, setBgImageIndex] = useState(0); // 初始第一張
    const [bgImage, setBgImage] = useState(imageList[0]);

    // 切換下一張背景圖
    const cycleToNextImage = () => {
        setBgImageIndex((prevIndex) => {
            const newIndex = (prevIndex + 1) % imageList.length;
            setBgImage(imageList[newIndex]);
            return newIndex;
        });
    };

    // 重設為第一張
    const resetToInitialBackground = () => {
        setBgImageIndex(0);
        setBgImage(imageList[0]);
    };

    // 設定背景圖片至 body（或指定容器）
    useEffect(() => {
        document.body.style.backgroundImage = `url(${bgImage})`;
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center';
        document.body.style.backgroundRepeat = 'no-repeat';
        document.body.style.transition = 'background-image 0.5s ease';

        return () => {
            document.body.style.backgroundImage = '';
        };
    }, [bgImage]);


    return (
        <div className="home-screen">
            <ViewerUI
                onCycleBg={cycleToNextImage}
                onResetBg={resetToInitialBackground}
                onResetPage={resetPage}
                onClearChat={clearMessages}
            />
            {isLoading && <LoadingOverlay show={isLoading} />}
            <button onClick={toggleFullScreen} className="fullscreen-toggle">
                {isFullScreen ? <FaCompass size={20} /> : <FaExpand size={20} />}
            </button>
            <h1 className="home-title">歡迎來到臺東大學資工系 AI 助理</h1>
            <button className="start-button" onClick={() => navigate('/app')}>
                開始互動
            </button>
        </div>
    );
};

export default HomeScreen;
