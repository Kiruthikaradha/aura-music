import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { useMusic } from "@/contexts/MusicContext";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const rounded = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(rounded / 60);
  const remaining = rounded % 60;
  return `${minutes}:${remaining.toString().padStart(2, "0")}`;
}

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const { playlist, currentIndex, isPlaying, setIsPlaying, playNext, playPrevious } =
    useMusic();

  const currentSong = playlist[currentIndex];
  const canShowPlayer = playlist.length > 0 && Boolean(currentSong);

  useEffect(() => {
    if (!audioRef.current || !currentSong) {
      return;
    }
    audioRef.current.load();
    setProgress(0);
    if (isPlaying) {
      void audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentSong, isPlaying, setIsPlaying]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (!audioRef.current || !currentSong) return;
    if (isPlaying) {
      void audioRef.current.play().catch(() => setIsPlaying(false));
      return;
    }
    audioRef.current.pause();
  }, [isPlaying, currentSong, setIsPlaying]);

  const progressPercent = useMemo(
    () => (duration > 0 ? (progress / duration) * 100 : 0),
    [duration, progress],
  );

  if (!canShowPlayer) {
    return null;
  }

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-0 md:bottom-4 left-0 md:left-[80px] right-0 md:right-4 z-40 md:rounded-2xl glass-strong mb-16 md:mb-0"
      style={{ borderTop: "1px solid var(--glass-border)" }}
    >
      <audio
        ref={audioRef}
        onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onEnded={playNext}
      >
        <source src={currentSong.audio_url} />
      </audio>

      <div className="relative h-1 w-full md:rounded-t-2xl overflow-hidden bg-secondary/30">
        <motion.div
          className="h-full rounded-full"
          style={{
            width: `${progressPercent}%`,
            background: "linear-gradient(90deg, var(--neon-purple), var(--neon-pink), var(--neon-blue))",
          }}
          transition={{ duration: 0.1 }}
        />
      </div>

      <div className="flex items-center justify-between px-4 py-3 gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <img
            src={currentSong.thumbnail}
            alt={currentSong.song_name}
            className="w-12 h-12 rounded-full object-cover flex-shrink-0 neon-glow"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate text-foreground">{currentSong.song_name}</p>
            <p className="text-xs text-muted-foreground truncate">{currentSong.artist}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="text-foreground"
            onClick={playPrevious}
          >
            <SkipBack className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground neon-glow"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="text-foreground"
            onClick={playNext}
          >
            <SkipForward className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="hidden md:flex items-center gap-3 flex-1 justify-end">
          <span className="text-xs text-muted-foreground">{formatTime(progress)}</span>
          <span className="text-xs text-muted-foreground">/</span>
          <span className="text-xs text-muted-foreground">{formatTime(duration)}</span>
          <Volume2 className="w-4 h-4 text-muted-foreground" />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            className="w-20 accent-primary"
          />
        </div>
      </div>
    </motion.div>
  );
}
