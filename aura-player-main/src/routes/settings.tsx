import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Palette, Shield, Volume2, Wifi, Moon, Smartphone } from "lucide-react";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-colors duration-300 ${
        enabled ? "bg-primary neon-glow" : "bg-secondary"
      }`}
    >
      <motion.div
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-foreground"
      />
    </button>
  );
}

const settingSections = [
  {
    title: "General",
    items: [
      { icon: Bell, label: "Notifications", description: "Push notifications for new recommendations", toggle: true },
      { icon: Moon, label: "Dark Mode", description: "Always enabled for premium experience", toggle: true, defaultOn: true },
      { icon: Volume2, label: "Auto-play", description: "Automatically play next track", toggle: true, defaultOn: true },
    ],
  },
  {
    title: "Preferences",
    items: [
      { icon: Palette, label: "Theme Color", description: "Purple Neon (Default)", toggle: false },
      { icon: Smartphone, label: "Audio Quality", description: "Very High (320kbps)", toggle: false },
      { icon: Wifi, label: "Download Quality", description: "High quality over Wi-Fi only", toggle: true },
    ],
  },
  {
    title: "Privacy",
    items: [
      { icon: Shield, label: "Private Session", description: "Hide your listening activity", toggle: true },
    ],
  },
];

function SettingsPage() {
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    "Dark Mode": true,
    "Auto-play": true,
  });

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6 flex items-center gap-4"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center neon-glow"
        >
          <User className="w-8 h-8 text-primary-foreground" />
        </motion.div>
        <div>
          <h2 className="text-lg font-bold text-foreground">Music Lover</h2>
          <p className="text-sm text-muted-foreground">Premium Member</p>
        </div>
        <button className="ml-auto px-4 py-2 rounded-xl text-sm font-medium bg-primary/15 text-primary hover:bg-primary/25 transition-all">
          Edit Profile
        </button>
      </motion.div>

      {/* Settings sections */}
      {settingSections.map((section, si) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + si * 0.1 }}
        >
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">{section.title}</h3>
          <div className="glass rounded-2xl divide-y divide-border/30">
            {section.items.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ backgroundColor: "oklch(0.22 0.03 285 / 50%)" }}
                className="flex items-center gap-4 p-4 transition-all rounded-lg cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/50 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
                {item.toggle && (
                  <Toggle
                    enabled={!!toggles[item.label]}
                    onToggle={() => setToggles((t) => ({ ...t, [item.label]: !t[item.label] }))}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
