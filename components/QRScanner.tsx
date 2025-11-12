import React, { useRef, useEffect, useState } from 'react';

const CheckIcon = () => (
    <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
    </svg>
);

const QRScanner: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [scanResult, setScanResult] = useState<{ name: string; id: string } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isCameraActive, setIsCameraActive] = useState(false);

    useEffect(() => {
        let stream: MediaStream | null = null;
        
        const startCamera = async () => {
            try {
                if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                        setIsCameraActive(true);

                        // Simulate scanning
                        setTimeout(() => {
                            setScanResult({ name: 'Alice Johnson', id: 's001' });
                        }, 3000);
                    }
                } else {
                    setError('Camera access is not supported by this browser.');
                }
            } catch (err) {
                console.error("Error accessing camera: ", err);
                setError('Could not access the camera. Please grant permission and try again.');
            }
        };

        startCamera();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const resetScanner = () => {
        setScanResult(null);
        // In a real app, you would re-trigger the scanning logic here.
        setTimeout(() => {
            setScanResult({ name: 'Bob Williams', id: 's002' });
        }, 3000);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">QR Code Scanner</h2>
            <p className="text-gray-600 mb-6">Point the camera at a student's ID card to mark their attendance.</p>
            
            <div className="relative w-full aspect-square bg-gray-900 rounded-lg overflow-hidden flex items-center justify-center">
                {error && <p className="text-red-500 p-4">{error}</p>}
                
                {!error && <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />}
                
                {isCameraActive && !scanResult && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <div className="w-2/3 h-2/3 border-4 border-dashed border-white rounded-lg opacity-75"/>
                        <p className="mt-4 text-white font-semibold text-lg drop-shadow-lg">Scanning...</p>
                    </div>
                )}
                
                {scanResult && (
                    <div className="absolute inset-0 bg-green-500 bg-opacity-90 flex flex-col items-center justify-center space-y-4 transition-opacity duration-300">
                        <CheckIcon />
                        <h3 className="text-2xl font-bold text-white">Attendance Marked!</h3>
                        <p className="text-lg text-white">{scanResult.name} ({scanResult.id})</p>
                        <button 
                            onClick={resetScanner}
                            className="mt-4 px-6 py-2 bg-white text-green-600 font-semibold rounded-full hover:bg-gray-100 transition-colors"
                        >
                            Scan Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default QRScanner;
