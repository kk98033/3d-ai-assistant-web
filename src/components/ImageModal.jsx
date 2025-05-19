// src/components/ImageModal.jsx
import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import './InfoBlock.css';

const ImageModal = ({ src, alt, onClose }) => {
    // 鎖定滾動
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        };
    }, []);

    return ReactDOM.createPortal(
        <div className="image-modal-overlay" onClick={onClose}>
            <img className="image-modal-content" src={src} alt={alt} />
        </div>,
        document.body
    );
};

export default ImageModal;