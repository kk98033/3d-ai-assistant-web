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
// const socket = io('http://192.168.0.233:6969');

const BottomBar = () => {
    const { currentVrmRef, loadAnimation, loadVRMAnimation } = useVRM();
    const [isRecording, setIsRecording] = useState(false);
    const [recorder, setRecorder] = useState(null);
    const [audioContext, setAudioContext] = useState(null);
    const [showOverlay, setShowOverlay] = useState(false);
    const { showLoading, hideLoading } = useLoading();
    const { addMessage, cycleBackgroundImage, updateLastAIMessage } = useChat();
    const navigate = useNavigate();
    const audioChunksRef = useRef([]);

    const [isThinking, setIsThinking] = useState(false);
    const [thinkingMessage, setThinkingMessage] = useState('');
    const streamedResponseRef = useRef('');
    const aiTimestampRef = useRef(null);

    const playingAudios = [];
    
    useEffect(() => {
        
        let inCodeBlock = false;
    
        socket.off('partial_response');
        socket.off('bot_response');
        socket.off('thought_step');
        socket.off('thinking_status');
        socket.off('audio_stream');
        socket.off('audio_done');
        socket.off('transcription');
    
        socket.on('transcription', (data) => {
            const userSpeech = data.text;
            addMessage(userSpeech, 'user', 'user_question');
        });
    
        socket.on('partial_response', (data) => {
            const rawText = data.text;
            console.log("[DEBUG] partial_response received:", rawText);
    
            if (rawText.includes('```')) {
                console.log("[DEBUG] 包含");
                const parts = rawText.split('```');
    
                parts.forEach((part, idx) => {
                    const cleanedPart = part.replace(/`/g, '');
    
                    if (idx % 2 === 0) {
                        if (aiTimestampRef.current === null) {
                            aiTimestampRef.current = addMessage(cleanedPart, 'ai', 'ai_response');
                            streamedResponseRef.current = cleanedPart;
                        } else {
                            streamedResponseRef.current += cleanedPart;
                            updateLastAIMessage(streamedResponseRef.current, aiTimestampRef.current);
                        }
                    } else {
                        inCodeBlock = !inCodeBlock;
                        aiTimestampRef.current = addMessage(cleanedPart, 'ai', 'ai_response');
                        streamedResponseRef.current = cleanedPart;
                    }
                });
            } else {
                const cleanedText = rawText.replace(/`/g, '');
                if (aiTimestampRef.current === null) {
                    console.log("[DEBUG] B4 NULL", aiTimestampRef.current, aiTimestampRef.current === null);
                    aiTimestampRef.current = addMessage(cleanedText, 'ai', 'ai_response');
                    streamedResponseRef.current = cleanedText;
                    console.log("[DEBUG] NULL", aiTimestampRef.current);
                } else {
                    streamedResponseRef.current += cleanedText;
                    updateLastAIMessage(streamedResponseRef.current, aiTimestampRef.current);
                }
            }
        });
    
        // 建議加上 socket.on('bot_response') 時清除狀態
        socket.on('bot_response', () => {
            aiTimestampRef.current = null;
            streamedResponseRef.current = '';
        });        
        
    
        socket.on('thought_step', (data) => {
            let finalText = '';
            if (data.thought) {
                finalText += `Thought: ${data.thought}\n`;
            }
            finalText += `參考資料：${data.observation}`;
            addMessage(finalText, 'ai', 'thought_bundle');
        });
    
        socket.on('bot_response', () => {
            setIsThinking(false);
            setThinkingMessage('');
        });
    
        socket.on('thinking_status', (status) => {
            setIsThinking(true);
            setThinkingMessage(status);
        });
    
        socket.on('audio_stream', (chunk) => {
            audioChunksRef.current.push(chunk);
        });
    
        socket.on('audio_done', () => {
            setIsThinking(false);
            setThinkingMessage('');

            // 停止所有 audio 聲音
            playingAudios.forEach(a => {
                a.pause();
                a.currentTime = 0;
            });
            playingAudios.length = 0;
    
            const blob = new Blob(audioChunksRef.current, { type: 'audio/ogg' });
            const audioUrl = URL.createObjectURL(blob);
            syncMouthAnimation(audioUrl, currentVrmRef.current, loadAnimation, loadVRMAnimation);
            const audio = new Audio(audioUrl);
            audio.play();
            playingAudios.push(audio);
            audioChunksRef.current = [];
        });
    
        return () => {
            socket.off('partial_response');
            socket.off('bot_response');
            socket.off('thought_step');
            socket.off('thinking_status');
            socket.off('audio_stream');
            socket.off('audio_done');
            socket.off('transcription');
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
            // socket.emit('voice_chat', { audio: audioBytes });
            socket.emit('voice_chat_stream', { audio: audioBytes });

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
