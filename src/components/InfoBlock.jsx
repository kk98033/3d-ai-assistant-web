import React, { useState } from 'react';
import './InfoBlock.css';
import AskAIButton from './AskAIButton';
import ImageModal from './ImageModal';

const InfoBlock = ({
    title,
    blocks = [],
    askQuery,
    onBack,
    onAskAI,
}) => {
    const [activeImage, setActiveImage] = useState(null); // 管理點擊放大的圖片

    return (
        <div className="content-box">
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem',
                    flexWrap: 'wrap',
                }}
            >
                <h2 style={{ margin: 0 }}>{title}</h2>
                <div style={{ flexShrink: 0, maxHeight: '36px' }}>
                    <AskAIButton
                        query={askQuery}
                        onClick={(query) => {
                            onBack?.();
                            setTimeout(() => {
                                onAskAI?.(query);
                            }, 300);
                        }}
                    />
                </div>
            </div>

            {blocks.map((block, index) => {
                switch (block.type) {
                    case 'title':
                        return (
                            <h3
                                key={index}
                                style={{
                                    fontSize: '20px',
                                    marginTop: '1.5rem',
                                    marginBottom: '0.75rem',
                                    color: '#333',
                                }}
                            >
                                {block.content}
                            </h3>
                        );

                    case 'paragraph':
                        return (
                            <p key={index} style={{ fontSize: '18px', marginBottom: '1rem' }}>
                                {block.content}
                            </p>
                        );

                    case 'image':
                        return (
                            <div key={index}>
                                <img
                                    src={block.src}
                                    alt={block.alt}
                                    style={{
                                        width: '100%',
                                        maxWidth: '900px',
                                        borderRadius: '12px',
                                        marginBottom: '1rem',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                                        cursor: 'zoom-in',
                                    }}
                                    onClick={() => setActiveImage(index)}
                                />
                                {activeImage === index && (
                                    <ImageModal
                                        src={block.src}
                                        alt={`${block.alt}（放大）`}
                                        onClose={() => setActiveImage(null)}
                                    />
                                )}
                            </div>
                        );

                    case 'list':
                        return (
                            <ul
                                key={index}
                                style={{
                                    paddingLeft: '1.5rem',
                                    fontSize: '18px',
                                    lineHeight: '1.6',
                                    marginBottom: '1.5rem',
                                }}
                            >
                                {block.items.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        );

                    case 'table':
                        return (
                            <table key={index} className="info-table">
                                <thead>
                                    <tr>
                                        {block.headers.map((h, i) => (
                                            <th key={i}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {block.rows.map((row, ri) => (
                                        <tr key={ri}>
                                            {row.map((cell, ci) => (
                                                <td key={ci}>{cell}</td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        );

                    default:
                        return null;
                }
            })}
        </div>
    );
};

export default InfoBlock;