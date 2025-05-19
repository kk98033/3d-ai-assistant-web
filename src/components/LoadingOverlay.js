// src/components/LoadingOverlay.js
import React, { useEffect, useState } from 'react';
import './LoadingOverlay.css';

const LoadingOverlay = ({ show: propShow }) => {
  const [internalShow, setInternalShow] = useState(propShow ?? false);

  useEffect(() => {
    setInternalShow(propShow);
  }, [propShow]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key.toLowerCase() === 'o') {
        setInternalShow(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  if (!internalShow) return null;

  return (
    <div className="loading-overlay">
      <div className="voice-assistant-loader">
        <div className="circle"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
