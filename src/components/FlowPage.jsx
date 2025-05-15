// components/FlowPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FlowPage.css';

const FlowPage = () => {
    const navigate = useNavigate();

    return (
        <div className="page-container">
            <button onClick={() => navigate(-1)} className="back-button">← 返回</button>
            <h1 className="page-title">活動流程</h1>

            <div className="iframe-wrapper">
                <iframe
                    src="https://wcsie.nttu.edu.tw/p/406-1022-163021,r907.php?Lang=zh-tw"
                    title="活動流程"
                    width="100%"
                    height="100%"
                    style={{
                        border: 'none',
                        minHeight: '80vh',
                        width: '100%',
                    }}
                />
            </div>
        </div>
    );
};

export default FlowPage;