// components/WebsitePage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FlowPage.css';

const WebsitePage = () => {
    const navigate = useNavigate();

    return (
        <div className="page-container">
            <button onClick={() => navigate(-1)} className="back-button">← 返回</button>
            <h1 className="page-title">系上網頁</h1>

            <div className="content-box">
                <p>以下是臺東大學資訊工程學系的官方網站：</p>
                <a
                    href="https://wcsie.nttu.edu.tw/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="external-link"
                >
                    🔗 csie.nttu.edu.tw
                </a>
            </div>
        </div>
    );
};

export default WebsitePage;
