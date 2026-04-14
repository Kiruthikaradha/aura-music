import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useMood } from "@/contexts/MoodContext";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/emotion")({
  component: EmotionPage,
});

function EmotionPage() {
  const { isAuthenticated } = useAuth();
  const { detectedEmotion, detectedMood } = useMood();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      void navigate({ to: "/login" });
      return;
    }
    if (!detectedMood) {
      void navigate({ to: "/camera" });
    }
  }, [detectedMood, isAuthenticated, navigate]);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="glass rounded-3xl p-8 text-center">
        <p className="text-muted-foreground">Detected emotion</p>
        <h1 className="mt-2 text-4xl font-bold gradient-text capitalize">{detectedEmotion}</h1>
        <p className="mt-4 text-lg text-foreground">
          Mood mapped to <span className="text-primary font-semibold capitalize">{detectedMood}</span>
        </p>
        <button
          onClick={() => void navigate({ to: "/language" })}
          className="mt-8 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
