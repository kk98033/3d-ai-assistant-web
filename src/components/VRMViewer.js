// src/components/VRMViewer.js
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import { loadMixamoAnimation } from './loadMixamoAnimation';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass';
import { GammaCorrectionShader } from 'three/examples/jsm/shaders/GammaCorrectionShader';
import { controlBlendShapes } from './controlBlendShapes';
import ExpressionControls from './ExpressionControls';
import { FaImage, FaUndo, FaRedo, FaTrash, FaUserAlt } from 'react-icons/fa';
import './VRMViewer.css';


// 引入背景圖片
import backgroundImage from '../assets/images/main-bg.png';
import { syncMouthAnimation } from '../utils/syncMouthAnimation';
import { useVRM } from '../context/VRMContext';
import { applyFBXAnimation } from '../utils/animationUtils';
import { VRMAnimationLoaderPlugin, VRMLookAtQuaternionProxy } from '@pixiv/three-vrm-animation';
import { AnimationSystem, createAnimationSystem, resetAnimationSystemSingleton } from '../utils/AnimationSystem';
import { useChat } from '../context/ChatContext';
import AssistantUI from './AssistantUI';

// export const playProcessedAudioWithMouthAnimation = (audioUrl) => {
//     if (!currentVrmRef.current) {
//         console.error('VRM 模型未加載');
//         return;
//     }

//     syncMouthAnimation(audioUrl, currentVrmRef.current);
// };

const VRMViewer = () => {
    const { currentVrmRef, mixerRef, loadAnimation, loadVRMAnimation } = useVRM(); // 從 Context 獲取共享數據
    const mountRef = useRef(null);
    const fileInputRef = useRef(null);
    // const currentVrmRef = useRef(null); // 使用 useRef 管理當前的 VRM 模型
    const modelContainerRef = useRef(null); // 新增父級容器的引用
    // const mixerRef = useRef(null);

    const initialBg = localStorage.getItem('bgImage') || backgroundImage;
    const [bgImage, setBgImage] = useState(initialBg);

    const sceneRef = useRef(new THREE.Scene());
    const cameraRef = useRef(null);
    const rendererRef = useRef(null);
    const composerRef = useRef(null);
    const controlsRef = useRef(null);
    const lookAtTarget = useRef(new THREE.Object3D());
    const clockRef = useRef(new THREE.Clock());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { clearMessages } = useChat(); // 使用 clearMessages 函數
    const [showModelSelector, setShowModelSelector] = useState(false);

    const modelOptions = [
        '/models/teacher.vrm',
        '/models/Lapwing.vrm',
        '/models/AvatarSample_A.vrm',
        '/models/九条フレカ.vrm',
    ];
    const defaultModelUrl = localStorage.getItem('vrmModel') || '/models/teacher.vrm';

    const modelLoadedRef = useRef(false); // 防止模型重複加載
    const hasPlayedStartAnimation = useRef(false);

    // const animationSystem = new AnimationSystem(loadAnimation, loadVRMAnimation);
    const animationSystemRef = useRef(null);
    const hasStartedRef = useRef(false);
    const allowVrmUpdate = useRef(false);

    useEffect(() => {
        console.log('[AnimationSystem DEBUG] VRMViewer mounted，創建 AnimationSystem');

        animationSystemRef.current = createAnimationSystem(
            loadAnimation,
            loadVRMAnimation,
            () => currentVrmRef.current,
            () => {
                if (currentVrmRef.current && !modelContainerRef.current.children.includes(currentVrmRef.current.scene)) {
                    // modelContainerRef.current.add(currentVrmRef.current.scene);
                }
            }
        );

        // if (!hasStartedRef.current) {
        //     animationSystemRef.current.playStartWithIdleAndSpecialAnimations();
        //     hasStartedRef.current = true;
        // }

        return () => {
            console.log('[AnimationSystem DEBUG] VRMViewer unmounted，執行 dispose');
            animationSystemRef.current?.dispose();
            animationSystemRef.current = null;
            hasStartedRef.current = false;

            // 若你需要重設 singleton，可以加入這行：
            // resetAnimationSystemSingleton();
        };
    }, []);

    const imageList = [
        '/images/main-bg-3.png',
        '/images/1.JPG',
        '/images/2.gif',
        '/images/3.jpg',
        '/images/4.JPG',
        '/images/nttu-lib.png',
        // '/images/5.PNG',
        // '/images/6.jpg',
        '/images/main-bg.png',
    ];

    const [bgImageIndex, setBgImageIndex] = useState(-1); // 初始值為 -1，表示使用初始背景圖片

    const cycleToNextImage = () => {
        setBgImageIndex((prevIndex) => {
            const newIndex = (prevIndex + 1) % imageList.length;
            const newImage = imageList[newIndex];
            setBgImage(newImage);
            localStorage.setItem('bgImage', newImage); // 儲存背景到 localStorage
            return newIndex;
        });
    };

    // 初始化 Three.js
    useEffect(() => {
        console.log('初始化 Three.js 的 useEffect 被調用');
        const scene = sceneRef.current;

        // 加載背景圖片並設置為背景
        const textureLoader = new THREE.TextureLoader();
        textureLoader.load(
            bgImage,
            (texture) => {
                scene.background = texture;
            },
            undefined,
            (error) => {
                console.error('背景圖片加載失敗:', error);
                scene.background = new THREE.Color(0xdddddd);
                setError('背景圖片加載失敗');
            }
        );

        // 設置相機
        const camera = new THREE.PerspectiveCamera(
            30.0,
            window.innerWidth / window.innerHeight,
            0.1,
            20.0
        );
        camera.position.set(0.0, 1.0, 5.0);
        cameraRef.current = camera;

        // 設置渲染器
        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            powerPreference: 'high-performance', // 優化性能
        });
        if (!renderer.capabilities.isWebGL2) {
            console.warn('當前瀏覽器不支持 WebGL 2，渲染效果可能會受限');
        } renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        rendererRef.current = renderer;
        mountRef.current.appendChild(renderer.domElement);

        // 設置後處理
        const composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        const gammaCorrectionPass = new ShaderPass(GammaCorrectionShader);
        composer.addPass(gammaCorrectionPass);
        composerRef.current = composer;

        // 設置控制器
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.screenSpacePanning = true;
        controls.target.set(0.0, 1.0, 0.0);
        controls.update();
        controlsRef.current = controls;

        // 新增 LookAt 目標
        lookAtTarget.current.position.set(0, 1, 0); // 設置目標位置在螢幕正中央
        camera.add(lookAtTarget.current);

        // 添加燈光
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
        directionalLight.position.set(1.0, 1.0, 1.0).normalize();
        scene.add(directionalLight);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        // 創建模型的父級容器
        const modelContainer = new THREE.Group();
        scene.add(modelContainer);
        modelContainerRef.current = modelContainer;

        // 監聽滑鼠移動事件
        const handleMouseMove = (event) => {
            // 動態更新 LookAt 目標位置
            lookAtTarget.current.position.x =
                10.0 * ((event.clientX - 0.5 * window.innerWidth) / window.innerHeight);
            lookAtTarget.current.position.y =
                -10.0 * ((event.clientY - 0.5 * window.innerHeight) / window.innerHeight);
        };
        window.addEventListener('mousemove', handleMouseMove);

        // 處理窗口大小調整
        const handleResize = () => {
            if (cameraRef.current && rendererRef.current) {
                cameraRef.current.aspect = window.innerWidth / window.innerHeight;
                cameraRef.current.updateProjectionMatrix();
                rendererRef.current.setSize(window.innerWidth, window.innerHeight);
                composerRef.current.setSize(window.innerWidth, window.innerHeight);
            }
        };

        window.addEventListener('resize', handleResize);

        // 清理資源
        return () => {
            window.removeEventListener('resize', handleResize);
            if (rendererRef.current && mountRef.current?.contains(rendererRef.current.domElement)) {
                rendererRef.current.dispose();
                mountRef.current.removeChild(rendererRef.current.domElement);
            }
            if (composerRef.current) {
                composerRef.current.dispose();
            }
            if (controlsRef.current) {
                controlsRef.current.dispose();
            }
            if (currentVrmRef.current) {
                modelContainerRef.current.remove(currentVrmRef.current.scene);
                VRMUtils.deepDispose(currentVrmRef.current.scene);
                currentVrmRef.current = null;
            }
            if (mixerRef.current) {
                mixerRef.current.stopAllAction();
                const scene = currentVrmRef.current?.scene;
                if (scene) {
                    try {
                        mixerRef.current.uncacheRoot(scene);
                    } catch (err) {
                        console.warn('uncacheRoot failed:', err);
                    }
                }
                mixerRef.current = null;
            }
        };
    }, []); // 空依賴陣列，僅在組件掛載時運行一次

    useEffect(() => {
        let animationId = null;

        const animate = () => {
            animationId = requestAnimationFrame(animate);
            const deltaTime = clockRef.current.getDelta();
            if (mixerRef.current) mixerRef.current.update(deltaTime);
            if (currentVrmRef.current?.scene?.visible) {
                currentVrmRef.current.update(deltaTime);
            }
            composerRef.current.render();
        };

        animate();

        return () => {
            if (animationId !== null) {
                cancelAnimationFrame(animationId);
                console.log('[VRMViewer DEBUG] 已取消動畫迴圈');
            }
        };
    }, []);

    // 加載 VRM 模型
    useEffect(() => {
        console.log('加載 VRM 模型的 useEffect 被調用');
        if (modelLoadedRef.current) {
            console.log('模型已加載，跳過重複加載');
            return;
        }
        modelLoadedRef.current = true;

        if (!mountRef.current) return;

        const scene = sceneRef.current;

        // 自動載入 teacher.vrm
        // const defaultModelUrl = '/models/teacher.vrm'; // 放在 public/models/teacher.vrm
        const loader = new GLTFLoader();
        loader.register((parser) => new VRMLoaderPlugin(parser));
        loader.register((parser) => new VRMAnimationLoaderPlugin(parser));

        setLoading(true);
        setError(null);

        modelContainerRef.current.position.set(0, -100, 0); // 暫時藏起來

        loader.load(
            defaultModelUrl,
            (gltf) => {
                const vrm = gltf.userData.vrm;
                if (currentVrmRef.current) {
                    // modelContainerRef.position.set(0, -1.5, 0); // 移回正常位置
                    modelContainerRef.current.remove(currentVrmRef.current.scene);
                    VRMUtils.deepDispose(currentVrmRef.current.scene);
                }
                VRMUtils.removeUnnecessaryJoints(vrm.scene);
                currentVrmRef.current = vrm; // 更新 currentVrmRef
                vrm.scene.visible = false;

                // 手動創建 VRMLookAtQuaternionProxy
                if (!vrm.lookAt.quaternionProxy) {
                    const lookAtQuatProxy = new VRMLookAtQuaternionProxy(vrm.lookAt);
                    vrm.lookAt.quaternionProxy = lookAtQuatProxy;
                    vrm.scene.add(lookAtQuatProxy);
                }

                // 設置 LookAt 目標
                if (!vrm.lookAt.quaternionProxy) {
                    const lookAtQuatProxy = new VRMLookAtQuaternionProxy(vrm.lookAt);
                    vrm.lookAt.quaternionProxy = lookAtQuatProxy;
                    vrm.scene.add(lookAtQuatProxy);
                }
                vrm.lookAt.target = lookAtTarget.current;

                // 將頭部的 LookAt 功能啟用
                const headBone = vrm.humanoid.getBoneNode('head');
                if (headBone) {
                    headBone.lookAt(lookAtTarget.current.position);
                }

                // 將模型添加到父級容器
                modelContainerRef.current.add(vrm.scene);

                vrm.scene.traverse((obj) => {
                    obj.frustumCulled = false;
                });
                VRMUtils.rotateVRM0(vrm);

                // 調整父級容器的位置和縮放
                modelContainerRef.current.position.set(0, -1.5, 0); // 將模型稍微向下移動
                modelContainerRef.current.scale.set(2, 2, 2); // 將模型放大 2 倍

                console.log('VRM 模型加載成功:', vrm);

                // 控制 blendshape 動畫
                controlBlendShapes(vrm);

                // 列出骨骼名稱
                Object.keys(vrm.humanoid.humanBones).forEach((bone) => {
                    const node = vrm.humanoid.getNormalizedBoneNode(bone);
                    if (node) {
                        console.log(`VRM 骨骼: ${bone} - 節點名稱: ${node.name}`);
                    }
                });

                setLoading(false);

                // 加載完成後套用動畫
                // loadAnimation('/animations/idle.fbx');
                // loadVRMAnimation('animations/vrma/VRMA_02.vrma');

                // 開始播放起始動畫，接續待機動畫與特別動畫
                if (!hasPlayedStartAnimation.current) {
                    animationSystemRef.current?.playStartWithIdleAndSpecialAnimations();
                    hasPlayedStartAnimation.current = true;
                }

                // 自動加載默認動畫
                // loadAnimation('/animations/Talking.fbx');
            },
            undefined,
            (error) => {
                console.error('VRM 模型加載失敗:', error);
                setError('VRM 模型加載失敗');
                setLoading(false);
            }
        );

        // 清理資源（如果需要）
        return () => {
            console.log('[AnimationSystem DEBUG] VRMViewer unmounted，執行 dispose');
            animationSystemRef.current?.dispose();
            try {
                if (currentVrmRef.current?.scene && modelContainerRef.current) {
                    modelContainerRef.current.remove(currentVrmRef.current.scene);
                    VRMUtils.deepDispose(currentVrmRef.current.scene);
                }
                currentVrmRef.current = null;
            } catch (err) {
                console.log('VRM unload error:', err);
            }
        };
    }, []); // 空依賴陣列，僅在組件掛載時運行一次

    // 處理背景圖片變更
    useEffect(() => {
        const scene = sceneRef.current;

        if (!bgImage) return;

        const textureLoader = new THREE.TextureLoader();
        textureLoader.load(
            bgImage,
            (texture) => {
                scene.background = texture;
            },
            undefined,
            (error) => {
                console.error('背景圖片加載失敗:', error);
                scene.background = new THREE.Color(0xdddddd);
                setError('背景圖片加載失敗');
            }
        );

        // 釋放之前的 URL（如果是 blob URL）
        return () => {
            if (bgImage && typeof bgImage === 'string' && bgImage.startsWith('blob:')) {
                URL.revokeObjectURL(bgImage);
            }
        };
    }, [bgImage]);

    // 處理背景圖片更換
    const handleBgChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setBgImage(url);
        }
    };

    const resetToInitialBackground = () => {
        setBgImage(backgroundImage);
        setBgImageIndex(-1);
        localStorage.removeItem('bgImage'); // 清除儲存的背景
    };

    const resetPage = () => {
        window.location.reload(); // 重設頁面
    };

    const switchVRMModel = () => {
        const current = localStorage.getItem('vrmModel') || modelOptions[0];
        const nextIndex = (modelOptions.indexOf(current) + 1) % modelOptions.length;
        localStorage.setItem('vrmModel', modelOptions[nextIndex]);
        localStorage.setItem('fullscreenIntent', 'true');
        window.location.reload(); // 直接刷新頁面
    };

    return (
        <div>
            {/* 更改背景按鈕 */}
            <button
                onClick={cycleToNextImage}
                className="button-style change-bg-button"
            >
                <FaImage size={20} />
            </button>

            {/* 回復背景按鈕 */}
            <button
                onClick={resetToInitialBackground}
                className="button-style reset-bg-button"
            >
                <FaUndo size={20} />
            </button>

            {/* 隱藏的文件輸入 */}
            <input
                type="file"
                accept="image/*"
                onChange={handleBgChange}
                style={{ display: 'none' }} // 隱藏文件輸入
                ref={fileInputRef}
            />

            {/* 重設頁面按鈕 */}
            <button
                onClick={resetPage}
                className="button-style reset-page-button"
            >
                <FaRedo size={20} />
            </button>

            {/* 清除 ChatBox 按鈕 */}
            {/* <button
                onClick={clearMessages}
                className="button-style clear-chat-button"
            >
                <FaTrash size={20} />
            </button> */}

            <button
                onClick={() => setShowModelSelector(true)}
                className="button-style switch-model-button"
                title="切換模型"
            >
                <FaUserAlt size={20} />
            </button>

            {/* 顯示加載指示器 */}
            {loading && (
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        color: '#fff',
                        zIndex: 2,
                    }}
                >
                    加載中...
                </div>
            )}

            {/* 顯示錯誤消息 */}
            {error && (
                <div
                    style={{
                        position: 'absolute',
                        top: '60%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        color: 'red',
                        zIndex: 2,
                    }}
                >
                    {error}
                </div>
            )}

            <div ref={mountRef} style={{ width: '100%', height: '100vh' }}>
                {/* 渲染區域，不顯示任何文字 */}
            </div>
            {currentVrmRef.current && <ExpressionControls vrm={currentVrmRef.current} />} {/* 添加表情控制器 */}

            {showModelSelector && (
                <div
                    className="model-selector-overlay"
                    onClick={(e) => {
                        if (e.target.classList.contains('model-selector-overlay')) {
                            setShowModelSelector(false);
                        }
                    }}
                >
                    <div className="model-selector-modal">
                        <h2 className="model-selector-title">選擇導覽員模型</h2>
                        <div className="model-list">
                            {modelOptions.map((modelPath, index) => {
                                const filename = modelPath.split('/').pop(); // 例如 assistant.vrm
                                const basename = filename.replace('.vrm', ''); // 例如 assistant
                                const imagePath = `/models/${basename}.png`;

                                return (
                                    <div
                                        key={index}
                                        className="model-item"
                                        onClick={() => {
                                            localStorage.setItem('vrmModel', modelPath);
                                            localStorage.setItem('fullscreenIntent', 'true');
                                            window.location.reload();
                                        }}
                                    >
                                        <img src={imagePath} alt={basename} className="model-image" />
                                        <div className="model-name">{filename}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VRMViewer;
