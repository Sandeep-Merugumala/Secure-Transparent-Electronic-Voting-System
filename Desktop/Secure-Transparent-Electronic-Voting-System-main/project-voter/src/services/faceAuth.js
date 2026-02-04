import * as faceapi from 'face-api.js';

// Load models
export const loadModels = async () => {
    const MODEL_URL = '/models/weights';
    await Promise.all([
        // faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL), // Skipping heavy model
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
    ]);
};

// Get face descriptor from an image (HTMLImageElement as input)
export const getFaceDescriptor = async (imageElement) => {
    const detection = await faceapi.detectSingleFace(imageElement)
        .withFaceLandmarks()
        .withFaceDescriptor();

    if (!detection) {
        throw new Error('No face detected');
    }

    return detection.descriptor;
};

// Compare two descriptors
export const matchFaces = (descriptor1, descriptor2) => {
    const distance = faceapi.euclideanDistance(descriptor1, descriptor2);
    console.log("Face Distance:", distance); // Debugging
    // Threshold usually 0.6. Relaxed to 0.6 for better UX.
    // Lower distance = closer match.
    return distance < 0.6;
};

// Enroll Face (Testing Mode)
export const enrollFace = async (voterId, descriptor) => {
    try {
        const response = await fetch(`http://${window.location.hostname}:5001/api/update-face`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ voterId, faceDescriptor: descriptor })
        });
        return await response.json();
    } catch (err) {
        console.error("Enrollment failed:", err);
        throw err;
    }
};
