import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { SongCard } from "@/components/SongCard";
import { useAuth } from "@/contexts/AuthContext";
import { useMood } from "@/contexts/MoodContext";
import { useMusic } from "@/contexts/MusicContext";
import { fetchSongs } from "@/lib/api";

export const Route = createFileRoute("/playlist")({
  component: PlaylistPage,
});

function PlaylistPage() {
  const navigate = useNavigate();
  const { token, isAuthenticated } = useAuth();
  const { detectedMood, selectedLanguage } = useMood();
  const { playlist, setPlaylist, playSong } = useMusic();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      void navigate({ to: "/login" });
      return;
    }
    if (!detectedMood) {
      void navigate({ to: "/camera" });
      return;
    }
    if (!selectedLanguage) {
      void navigate({ to: "/language" });
      return;
    }

    const loadSongs = async () => {
      setLoading(true);
      setError("");
      try {
        const songs = await fetchSongs(detectedMood, selectedLanguage, token);
        setPlaylist(songs);
      } catch (requestError) {
        setError(requestError instanceof Error ? requestError.message : "Failed to load songs.");
      } finally {
        setLoading(false);
      }
    };

    void loadSongs();
  }, [detectedMood, isAuthenticated, navigate, selectedLanguage, setPlaylist, token]);

  const subtitle = useMemo(
    () => `${detectedMood || "unknown"} mood in ${selectedLanguage || "unknown"} language`,
    [detectedMood, selectedLanguage],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold gradient-text">Your playlist</h1>
        <p className="text-sm text-muted-foreground mt-2">Showing songs for {subtitle}</p>
      </div>
      {loading && <p className="text-sm text-primary">Loading songs...</p>}
      {error && <p className="text-sm text-destructive">{error}</p>}
      {!loading && !error && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {playlist.map((song, index) => (
            <SongCard
              key={song.id}
              title={song.song_name}
              artist={song.artist}
              mood={song.mood}
              color="oklch(0.65 0.25 300)"
              thumbnail={song.thumbnail}
              index={index}
              onPlay={() => {
                playSong(index);
                void navigate({ to: "/player" });
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
