import { motion } from "framer-motion";
import { Play } from "lucide-react";

interface SongCardProps {
  id?: number;
  title: string;
  artist: string;
  mood: string;
  color: string;
  index: number;
  thumbnail?: string;
  onPlay?: () => void;
}

export function SongCard({
  title,
  artist,
  mood,
  color,
  index,
  thumbnail,
  onPlay,
}: SongCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ scale: 1.03, y: -4 }}
      onClick={onPlay}
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
    >
      {thumbnail ? (
        <img src={thumbnail} alt={title} className="aspect-square w-full object-cover" />
      ) : (
        <div
          className="aspect-square w-full"
          style={{
            background: `linear-gradient(135deg, ${color}, oklch(0.2 0.03 285))`,
          }}
        />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 flex items-center justify-center bg-background/30 backdrop-blur-sm"
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 rounded-full bg-primary flex items-center justify-center neon-glow"
        >
          <Play className="w-6 h-6 text-primary-foreground ml-1" />
        </motion.div>
      </motion.div>

      {/* Glow border on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px oklch(0.65 0.25 300 / 40%), 0 0 20px oklch(0.65 0.25 300 / 20%)` }}
      />

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="text-sm font-bold text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{artist}</p>
        <span className="inline-block mt-2 px-2 py-0.5 text-[10px] font-medium rounded-full bg-primary/20 text-primary">
          {mood}
        </span>
      </div>
    </motion.div>
  );
}
