import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Camera, Aperture } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useMood } from "@/contexts/MoodContext";
import { detectEmotion } from "@/lib/api";

export const Route = createFileRoute("/camera")({
  component: CameraPage,
});

function CameraPage() {
  const [streamReady, setStreamReady] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [error, setError] = useState("");
  const [ripples, setRipples] = useState<number[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const { token, isAuthenticated } = useAuth();
  const { setDetectedResult } = useMood();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      void navigate({ to: "/login" });
      return;
    }

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: 640, height: 480 },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setStreamReady(true);
      } catch {
        setError("Camera access failed. Please allow camera permissions.");
      }
    };

    void startCamera();

    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, [isAuthenticated, navigate]);

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current || !token) {
      return;
    }

    setCapturing(true);
    setError("");
    setRipples((r) => [...r, Date.now()]);

    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error("Canvas is not available.");
      }

      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const base64Image = canvas.toDataURL("image/jpeg");
      const response = await detectEmotion(base64Image, token);
      setDetectedResult(response.emotion, response.mapped_mood);
      void navigate({ to: "/emotion" });
    } catch (captureError) {
      setError(
        captureError instanceof Error
          ? captureError.message
          : "Unable to detect emotion. Please try again.",
      );
    } finally {
      setCapturing(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl md:text-3xl font-bold gradient-text text-center"
      >
        Detect Your Mood
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-muted-foreground text-sm text-center max-w-sm"
      >
        Position your face in the frame and capture to analyze your current mood
      </motion.p>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring" }}
        className="relative"
      >
        <div className="absolute -inset-3 rounded-full animate-pulse-glow" />

        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full relative overflow-hidden gradient-border">
          <div className="w-full h-full rounded-full bg-secondary/30 flex items-center justify-center overflow-hidden">
            {streamReady ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="h-full w-full object-cover scale-x-[-1]"
              />
            ) : (
              <Camera className="w-16 h-16 text-muted-foreground/40" />
            )}
            {capturing && (
              <motion.div
                initial={{ top: "0%" }}
                animate={{ top: "100%" }}
                transition={{ duration: 1.5, repeat: 1, ease: "linear" }}
                className="absolute left-0 right-0 h-0.5"
                style={{
                  background: "linear-gradient(90deg, transparent, var(--neon-purple), var(--neon-pink), transparent)",
                  boxShadow: "0 0 20px var(--neon-purple)",
                }}
              />
            )}
          </div>
        </div>

        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
            className="absolute w-6 h-6"
            style={{
              top: i < 2 ? "8%" : "auto",
              bottom: i >= 2 ? "8%" : "auto",
              left: i % 2 === 0 ? "8%" : "auto",
              right: i % 2 === 1 ? "8%" : "auto",
              borderTop: i < 2 ? "2px solid var(--neon-purple)" : "none",
              borderBottom: i >= 2 ? "2px solid var(--neon-purple)" : "none",
              borderLeft: i % 2 === 0 ? "2px solid var(--neon-purple)" : "none",
              borderRight: i % 2 === 1 ? "2px solid var(--neon-purple)" : "none",
            }}
          />
        ))}
      </motion.div>

      <div className="relative">
        {ripples.map((id) => (
          <motion.div
            key={id}
            initial={{ scale: 0.8, opacity: 0.7 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ duration: 0.8 }}
            onAnimationComplete={() => setRipples((r) => r.filter((x) => x !== id))}
            className="absolute inset-0 rounded-full border-2 border-primary"
          />
        ))}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleCapture}
          disabled={capturing || !streamReady}
          className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center neon-glow disabled:opacity-50"
        >
          <Aperture className={`w-8 h-8 text-primary-foreground ${capturing ? "animate-spin" : ""}`} />
        </motion.button>
      </div>

      {capturing && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-primary font-medium"
        >
          Analyzing your mood...
        </motion.p>
      )}
      {error && <p className="text-sm text-destructive">{error}</p>}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
