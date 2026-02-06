import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import { loadModels, getFaceDescriptor, matchFaces } from '../services/faceAuth';

const FaceScanner = ({ onScanSuccess, onScanFailure, currentUser, onEnroll, mode = 'verify' }) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [isModelLoaded, setIsModelLoaded] = useState(false);
    const [status, setStatus] = useState('Initializing Face ID...');

    useEffect(() => {
        const startFaceAuth = async () => {
            try {
                // Pass a callback to update status during loading steps
                await loadModels((msg) => setStatus(msg));
                setIsModelLoaded(true);
                // setStatus('Models loaded. Starting camera...'); // Already set by callback
                startVideo();
            } catch (err) {
                console.error(err);
                setStatus(`Load Failed: ${err.message}`);
                if (onScanFailure) onScanFailure(new Error(`Failed to load AI models: ${err.message}`));
            }
        };
        startFaceAuth();
    }, []);

    const startVideo = () => {
        setStatus("Requesting Camera Permissions...");
        // Mobile constraint: Force front camera
        navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
            .then(stream => {
                setStatus("Camera Access Granted. Starting Stream...");
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    // Explicitly call play() in case autoPlay fails
                    videoRef.current.play()
                        .then(() => setStatus("Video Stream Active. Processing..."))
                        .catch(e => setStatus(`Autoplay Blocked: ${e.message}. Click to Start.`));
                } else {
                    setStatus("Error: Video Element Missing (Ref Null)");
                }
            })
            .catch(err => {
                console.error(err);
                setStatus(`Camera Error: ${err.name} - ${err.message}`);
                if (onScanFailure) onScanFailure(err);
            });
    };

    const handleVideoPlay = async () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        if (!video || !canvas) return;

        // CRITICAL: Use videoWidth (intrinsic) not width (attribute)
        // Wait for metadata to ensure dimensions are non-zero
        if (video.videoWidth === 0 || video.videoHeight === 0) {
            setStatus("Waiting for video dimensions...");
            return;
        }

        const displaySize = { width: video.videoWidth, height: video.videoHeight };
        faceapi.matchDimensions(canvas, displaySize);

        setStatus(mode === 'enroll' ? 'Scanning face for registration...' : `Verifying identity... (${displaySize.width}x${displaySize.height})`);

        const interval = setInterval(async () => {
            if (!videoRef.current) {
                clearInterval(interval);
                return;
            }

            try {
                // Detect face
                const detections = await faceapi.detectSingleFace(video)
                    .withFaceLandmarks()
                    .withFaceDescriptor();

                if (detections) {
                    const resizedDetections = faceapi.resizeResults(detections, displaySize);

                    // Clear previous drawings
                    const context = canvas.getContext('2d');
                    context.clearRect(0, 0, canvas.width, canvas.height);

                    // Draw box
                    faceapi.draw.drawDetections(canvas, resizedDetections);

                    // LOGIC BASED ON MODE
                    if (mode === 'enroll') {
                        // ENROLL MODE
                        setStatus('Face Captured! Registering...');
                        clearInterval(interval);
                        video.srcObject.getTracks().forEach(track => track.stop());
                        if (onEnroll) onEnroll(detections.descriptor);

                    } else {
                        // VERIFY MODE
                        if (currentUser && currentUser.faceDescriptor) {
                            const match = matchFaces(detections.descriptor, currentUser.faceDescriptor);
                            if (match) {
                                setStatus('Face Verified!');
                                clearInterval(interval);
                                video.srcObject.getTracks().forEach(track => track.stop());
                                if (onScanSuccess) onScanSuccess();
                            } else {
                                setStatus(`Face Found. Matching... (Not Verified)`);
                            }
                        } else {
                            setStatus('Error: No reference data for verification.');
                        }
                    }
                } else {
                    // Alert user if no face detected for feedback loop
                    setStatus("Scanning... (No Face Detected)");
                }
            } catch (error) {
                console.error("Detection error:", error);
                setStatus(`Detection Error: ${error.message}`);
            }
        }, 500);
    };

    return (
        <div style={{ position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto' }}>
            {/* Debug Status Overlay */}
            <div style={{
                background: '#333', color: '#fff', padding: '10px',
                marginBottom: '5px', borderRadius: '5px', fontSize: '0.9rem',
                textAlign: 'center'
            }}>
                DEBUG STATUS: {status}
            </div>

            <div style={{ position: 'relative' }}>
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    onPlay={handleVideoPlay}
                    onLoadedMetadata={handleVideoPlay} // Ensure dimensions are caught
                    // width="480" // REMOVED: Let it capture intrinsic size
                    // height="360" // REMOVED
                    style={{ borderRadius: '8px', width: '100%', height: 'auto', background: 'black', maxHeight: '400px', objectFit: 'cover' }}
                />
                <button
                    onClick={() => videoRef.current && videoRef.current.play()}
                    style={{
                        position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)',
                        zIndex: 10, padding: '5px 10px', background: 'rgba(255,255,255,0.8)', border: 'none', borderRadius: '4px',
                        display: status.includes('Blocked') || status.includes('Granted') ? 'block' : 'none'
                    }}
                >
                    Tap to Start Camera
                </button>
                <canvas
                    ref={canvasRef}
                    style={{ position: 'absolute', top: 0, left: 0 }}
                />
            </div>
        </div>
    );
};

export default FaceScanner;
