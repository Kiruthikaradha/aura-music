import { createContext, useContext, useMemo, useState } from "react";

const MOOD_STORAGE_KEY = "moodplay_detected_mood";
const EMOTION_STORAGE_KEY = "moodplay_detected_emotion";
const LANGUAGE_STORAGE_KEY = "moodplay_language";

interface MoodContextType {
  detectedMood: string;
  detectedEmotion: string;
  selectedLanguage: string;
  setDetectedResult: (emotion: string, mood: string) => void;
  setSelectedLanguage: (language: string) => void;
  clearMood: () => void;
}

const MoodContext = createContext<MoodContextType | undefined>(undefined);

function getStoredValue(key: string) {
  if (typeof window === "undefined") {
    return "";
  }
  return localStorage.getItem(key) ?? "";
}

export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [detectedMood, setDetectedMood] = useState(() => getStoredValue(MOOD_STORAGE_KEY));
  const [detectedEmotion, setDetectedEmotion] = useState(() =>
    getStoredValue(EMOTION_STORAGE_KEY),
  );
  const [selectedLanguage, setSelectedLanguageState] = useState(() =>
    getStoredValue(LANGUAGE_STORAGE_KEY),
  );

  const value = useMemo<MoodContextType>(
    () => ({
      detectedMood,
      detectedEmotion,
      selectedLanguage,
      setDetectedResult: (emotion, mood) => {
        setDetectedEmotion(emotion);
        setDetectedMood(mood);
        localStorage.setItem(EMOTION_STORAGE_KEY, emotion);
        localStorage.setItem(MOOD_STORAGE_KEY, mood);
      },
      setSelectedLanguage: (language) => {
        setSelectedLanguageState(language);
        localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
      },
      clearMood: () => {
        setDetectedMood("");
        setDetectedEmotion("");
        localStorage.removeItem(EMOTION_STORAGE_KEY);
        localStorage.removeItem(MOOD_STORAGE_KEY);
      },
    }),
    [detectedEmotion, detectedMood, selectedLanguage],
  );

  return <MoodContext.Provider value={value}>{children}</MoodContext.Provider>;
}

export function useMood() {
  const context = useContext(MoodContext);
  if (!context) {
    throw new Error("useMood must be used inside MoodProvider.");
  }
  return context;
}
