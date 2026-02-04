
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
                await loadModels();
                setIsModelLoaded(true);
                setStatus('Models loaded. Starting camera...');
                startVideo();
            } catch (err) {
                console.error(err);
                if (onScanFailure) onScanFailure(new Error('Failed to load AI models'));
            }
        };
        startFaceAuth();
    }, []);

    const startVideo = () => {
        navigator.mediaDevices.getUserMedia({ video: {} })
            .then(stream => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            })
            .catch(err => {
                console.error(err);
                setStatus('Error accessing camera');
                if (onScanFailure) onScanFailure(err);
            });
    };

    const handleVideoPlay = async () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        if (!video || !canvas) return;

        // Wait for video to be ready
        if (video.readyState !== 4) {
            setTimeout(handleVideoPlay, 500);
            return;
        }

        const displaySize = { width: video.videoWidth, height: video.videoHeight };
        faceapi.matchDimensions(canvas, displaySize);

        setStatus(mode === 'enroll' ? 'Scanning face for registration...' : 'Verifying identity...');

        const detect = async () => {
            // Stop if component unmounted or video stopped
            if (!videoRef.current || videoRef.current.paused || videoRef.current.ended) return;

            try {
                // Use TinyFaceDetector with 320px input (balance) and very low threshold for easy capture
                const options = new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.2 });

                const detections = await faceapi.detectSingleFace(videoRef.current, options)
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
                        // ENROLL MODE: Capture first good face
                        setStatus('Face Captured! Registering...');
                        if (onEnroll) onEnroll(detections.descriptor);
                        return; // Stop loop

                    } else {
                        // VERIFY MODE
                        if (currentUser && currentUser.faceDescriptor) {
                            const distance = faceapi.euclideanDistance(detections.descriptor, currentUser.faceDescriptor);
                            const match = distance < 0.6;

                            if (match) {
                                setStatus('Face Verified! (Match: ' + distance.toFixed(2) + ')');
                                if (onScanSuccess) onScanSuccess();
                                return; // Stop loop
                            } else {
                                setStatus(`No Match (Dist: ${distance.toFixed(2)} > 0.6)`);
                            }
                        } else {
                            setStatus('Error: No reference data for verification.');
                        }
                    }
                } else {
                    // No face detected this frame
                    // console.log("No face detected"); 
                }
            } catch (error) {
                console.error("Detection error:", error);
            }

            // Loop
            requestAnimationFrame(detect);
        };

        detect();
    };

    return (
        <div style={{ position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto' }}>
            <p style={{ textAlign: 'center', fontWeight: 'bold', minHeight: '1.5em', color: status.includes('Success') || status.includes('Verified') ? '#4ade80' : '#60a5fa' }}>
                {status}
            </p>
            <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '2px solid #3b82f6', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    onPlay={handleVideoPlay}
                    width="480"
                    height="360"
                    style={{ width: '100%', display: 'block' }}
                />
                <canvas
                    ref={canvasRef}
                    style={{ position: 'absolute', top: 0, left: 0 }}
                />
                {!isModelLoaded && (
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                        Loading AI Brain...
                    </div>
                )}
                {/* Visual Scanner Overlay */}
                <div style={{
                    position: 'absolute', top: '10%', left: '15%', right: '15%', bottom: '10%',
                    border: '2px dashed rgba(255, 255, 255, 0.5)', borderRadius: '16px',
                    pointerEvents: 'none'
                }}></div>
                <div style={{
                    position: 'absolute', top: '0', left: '0', width: '100%', height: '2px',
                    background: '#00ff00', boxShadow: '0 0 10px #00ff00', opacity: 0.5,
                    animation: 'scan 2.5s infinite linear'
                }}></div>
                <style>{`@keyframes scan { 0% { top: 10%; } 50% { top: 90%; } 100% { top: 10%; } }`}</style>
            </div>
            <div style={{ textAlign: 'center', marginTop: '10px' }}>
                <small style={{ color: '#6b7280' }}>Position your face within the frame</small>
            </div>
        </div>
    );
};

export default FaceScanner;

