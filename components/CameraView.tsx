
import React, { useRef, useEffect, useState } from 'react';
import { Camera, RefreshCw } from 'lucide-react';

interface CameraViewProps {
  onCapture: (base64: string) => void;
  className?: string;
}

const CameraView: React.FC<CameraViewProps> = ({ onCapture, className }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [captured, setCaptured] = useState<string | null>(null);

  useEffect(() => {
    async function setupCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Camera access error:", err);
      }
    }
    setupCamera();

    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const capture = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setCaptured(dataUrl);
        onCapture(dataUrl);
      }
    }
  };

  const reset = () => {
    setCaptured(null);
  };

  return (
    <div className={`relative bg-black rounded overflow-hidden ${className}`}>
      {!captured ? (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
          <button
            onClick={capture}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/20 hover:bg-white/40 p-3 rounded-full border border-white transition-all transform active:scale-90"
          >
            <Camera className="text-white w-6 h-6" />
          </button>
        </>
      ) : (
        <div className="relative w-full h-full">
          <img src={captured} alt="Captured" className="w-full h-full object-cover" />
          <button
            onClick={reset}
            className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white hover:bg-black/70"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-0 right-0 text-center">
            <span className="bg-teal-500 text-white px-3 py-1 rounded-full text-xs">Verified</span>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default CameraView;
