// src\components\BottomBar.js
import React, { useState, useEffect, useRef } from 'react';
import './BottomBar.css';
import { FaHome, FaMicrophone, FaQuestionCircle, FaStop } from 'react-icons/fa';
import { useLoading } from './LoadingContext';
import Recorder from 'recorder-js';
import { syncMouthAnimation } from '../utils/syncMouthAnimation';
import { useVRM } from '../context/VRMContext';
import { useChat } from '../context/ChatContext';
import { AnimationSystem } from '../utils/AnimationSystem';
import { useNavigate } from 'react-router-dom';
import io from 'socket.io-client';

const socket = io('http://210.240.160.29:6969');

const BottomBar = () => {
    const { currentVrmRef, loadAnimation, loadVRMAnimation } = useVRM();
    const [isRecording, setIsRecording] = useState(false);
    const [recorder, setRecorder] = useState(null);
    const [audioContext, setAudioContext] = useState(null);
    const [showOverlay, setShowOverlay] = useState(false);
    const { showLoading, hideLoading } = useLoading();
    const { addMessage, cycleBackgroundImage } = useChat();
    const navigate = useNavigate();
    const audioChunksRef = useRef([]);

    const [isThinking, setIsThinking] = useState(false);
    const [thinkingMessage, setThinkingMessage] = useState('');

    useEffect(() => {
        socket.on('transcription', (data) => {
            addMessage(data.text, 'user');
        });

        socket.on('bot_response', (data) => {
            addMessage(data.text, 'bot');
            setIsThinking(false);
            setThinkingMessage('');
        });

        socket.on('thinking_status', (status) => {
            addMessage(status, 'status'); // 加入聊天框，並標記為狀態訊息
            setIsThinking(true);
            setThinkingMessage(status);
        });

        socket.on('audio_stream', (chunk) => {
            audioChunksRef.current.push(chunk);
        });

        socket.on('audio_done', () => {
            // 停止顯示「思考中...」
            setIsThinking(false);
            setThinkingMessage('');

            console.log('audio done')
            const blob = new Blob(audioChunksRef.current, { type: 'audio/ogg' });
            const audioUrl = URL.createObjectURL(blob);
            syncMouthAnimation(audioUrl, currentVrmRef.current, loadAnimation, loadVRMAnimation);
            const audio = new Audio(audioUrl);
            audio.play();
            audioChunksRef.current = [];
        });

        return () => {
            socket.off('transcription');
            socket.off('bot_response');
            socket.off('thinking_status');
            socket.off('audio_stream');
            socket.off('audio_done');
        };
    }, [addMessage, currentVrmRef, loadAnimation, loadVRMAnimation]);

    useEffect(() => {
        if (isRecording) {
            const timer = setTimeout(stopRecording, 10000);
            return () => clearTimeout(timer);
        }
    }, [isRecording]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            setAudioContext(audioCtx);

            const newRecorder = new Recorder(audioCtx);
            newRecorder.init(stream);
            newRecorder.start();

            setRecorder(newRecorder);
            setIsRecording(true);
            cycleBackgroundImage();
        } catch (err) {
            console.error("無法訪問麥克風", err);
        }
    };

    const stopRecording = async () => {
        if (recorder) {
            setIsRecording(false);

            const { blob } = await recorder.stop(); // 確保先等 stop 完成
            setRecorder(null);
            audioContext.close();

            showLoading();

            const arrayBuffer = await blob.arrayBuffer();
            const audioBytes = new Uint8Array(arrayBuffer);
            socket.emit('voice_chat', { audio: audioBytes });

            hideLoading();
        }
    };


    return (
        <>
            <div className="bottom-bar">
                <button className="side-button" onClick={() => navigate('/')}> <FaHome size={30} /> </button>
                <button
                    className={`voice-button ${isRecording ? 'recording' : ''}`}
                    onClick={() => isRecording ? stopRecording() : startRecording()}
                >
                    {isRecording ? <FaStop size={50} /> : <FaMicrophone size={50} />}
                </button>
                <button className="side-button" onClick={() => setShowOverlay(true)}> <FaQuestionCircle size={30} /> </button>
            </div>

            {showOverlay && (
                <div className="overlay" onClick={() => setShowOverlay(false)}>
                    <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
                        <img src="./images/使用教學.png" alt="引導圖片" className="guide-image" />
                    </div>
                </div>
            )}
        </>
    );
};

export default BottomBar;
