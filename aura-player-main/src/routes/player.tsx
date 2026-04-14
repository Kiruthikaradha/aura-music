import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useMusic } from "@/contexts/MusicContext";

export const Route = createFileRoute("/player")({
  component: PlayerPage,
});

function PlayerPage() {
  const navigate = useNavigate();
  const { playlist, currentIndex } = useMusic();

  useEffect(() => {
    if (playlist.length === 0) {
      void navigate({ to: "/playlist" });
    }
  }, [navigate, playlist.length]);

  const currentSong = playlist[currentIndex];

  if (!currentSong) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="glass rounded-3xl p-6">
        <h1 className="text-2xl font-bold gradient-text">Now playing</h1>
        <div className="mt-4 flex items-center gap-4">
          <img
            src={currentSong.thumbnail}
            alt={currentSong.song_name}
            className="w-24 h-24 rounded-2xl object-cover"
          />
          <div>
            <p className="text-xl font-semibold">{currentSong.song_name}</p>
            <p className="text-muted-foreground">{currentSong.artist}</p>
            <p className="text-sm text-primary mt-2 capitalize">
              {currentSong.mood} • {currentSong.language}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
