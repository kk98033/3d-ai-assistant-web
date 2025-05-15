// src/components/ViewerUI.jsx
import React from 'react';
import { FaImage, FaUndo, FaRedo, FaTrash } from 'react-icons/fa';
import './VRMViewer.css';

const ViewerUI = ({ onCycleBg, onResetBg, onResetPage, onClearChat }) => {
    return (
        <>
            <button onClick={onCycleBg} className="button-style change-bg-button">
                <FaImage size={20} />
            </button>
            <button onClick={onResetBg} className="button-style reset-bg-button">
                <FaUndo size={20} />
            </button>
        </>
    );
};

export default ViewerUI;