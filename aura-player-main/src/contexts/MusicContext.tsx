import { createContext, useContext, useMemo, useState } from "react";
import type { Song } from "@/types/music";

interface MusicContextType {
  playlist: Song[];
  currentIndex: number;
  isPlaying: boolean;
  setPlaylist: (songs: Song[]) => void;
  setCurrentIndex: (index: number) => void;
  setIsPlaying: (playing: boolean) => void;
  playSong: (index: number) => void;
  playNext: () => void;
  playPrevious: () => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [playlist, setPlaylistState] = useState<Song[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const value = useMemo<MusicContextType>(
    () => ({
      playlist,
      currentIndex,
      isPlaying,
      setPlaylist: (songs) => {
        setPlaylistState(songs);
        setCurrentIndex(0);
      },
      setCurrentIndex,
      setIsPlaying,
      playSong: (index) => {
        setCurrentIndex(index);
        setIsPlaying(true);
      },
      playNext: () => {
        if (playlist.length === 0) return;
        setCurrentIndex((prev) => (prev + 1) % playlist.length);
        setIsPlaying(true);
      },
      playPrevious: () => {
        if (playlist.length === 0) return;
        setCurrentIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
        setIsPlaying(true);
      },
    }),
    [currentIndex, isPlaying, playlist],
  );

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used inside MusicProvider.");
  }
  return context;
}
