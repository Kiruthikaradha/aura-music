import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useMood } from "@/contexts/MoodContext";
import { useAuth } from "@/contexts/AuthContext";
import { savePreference } from "@/lib/api";

const languages = ["Tamil", "Malayalam", "Kannada", "Hindi"];

export const Route = createFileRoute("/language")({
  component: LanguagePage,
});

function LanguagePage() {
  const { token, isAuthenticated } = useAuth();
  const { detectedMood, selectedLanguage, setSelectedLanguage } = useMood();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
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

  const handleContinue = async () => {
    if (!selectedLanguage) {
      setError("Please choose a language.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await savePreference(selectedLanguage, token);
      void navigate({ to: "/playlist" });
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to save preference.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="glass rounded-3xl p-8">
        <h1 className="text-2xl font-bold gradient-text">Choose your language</h1>
        <p className="mt-2 text-muted-foreground">
          Mood: <span className="capitalize text-primary">{detectedMood}</span>
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {languages.map((language) => (
            <button
              key={language}
              onClick={() => setSelectedLanguage(language)}
              className={`rounded-xl px-4 py-3 border transition-all ${
                selectedLanguage === language
                  ? "bg-primary/20 border-primary text-primary"
                  : "bg-secondary/40 border-input text-foreground"
              }`}
            >
              {language}
            </button>
          ))}
        </div>
        {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
        <button
          onClick={handleContinue}
          disabled={loading}
          className="mt-6 rounded-xl bg-primary px-6 py-2.5 text-primary-foreground font-medium disabled:opacity-60"
        >
          {loading ? "Saving..." : "Get playlist"}
        </button>
      </div>
    </div>
  );
}
