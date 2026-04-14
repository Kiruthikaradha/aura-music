import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Camera,
  Smile,
  Settings,
  Music,
  ChevronLeft,
  ChevronRight,
  Languages,
  ListMusic,
  PlayCircle,
  LogIn,
} from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: LogIn, label: "Login", path: "/login" },
  { icon: Camera, label: "Camera", path: "/camera" },
  { icon: Smile, label: "Emotion", path: "/emotion" },
  { icon: Languages, label: "Language", path: "/language" },
  { icon: ListMusic, label: "Playlist", path: "/playlist" },
  { icon: PlayCircle, label: "Player", path: "/player" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="hidden md:flex flex-col fixed left-0 top-0 h-full z-40 glass-strong"
        style={{ borderRight: "1px solid var(--glass-border)" }}
      >
        <div className="flex items-center gap-3 px-4 h-16">
          {!collapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
              <Music className="w-7 h-7 text-primary" />
              <span className="text-lg font-bold gradient-text">MoodPlay</span>
            </motion.div>
          )}
          {collapsed && <Music className="w-7 h-7 text-primary mx-auto" />}
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group relative ${
                    active
                      ? "bg-primary/15 text-primary neon-glow"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <item.icon className={`w-5 h-5 flex-shrink-0 ${active ? "text-primary" : "group-hover:text-primary"} transition-colors`} />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        className="text-sm font-medium whitespace-nowrap overflow-hidden"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-3 mx-2 mb-4 rounded-xl hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-all"
        >
          {collapsed ? <ChevronRight className="w-5 h-5 mx-auto" /> : (
            <div className="flex items-center gap-2">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm">Collapse</span>
            </div>
          )}
        </button>
      </motion.aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-strong px-2 pb-[env(safe-area-inset-bottom)]" style={{ borderTop: "1px solid var(--glass-border)" }}>
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-[10px] font-medium">{item.label}</span>
                  {active && (
                    <motion.div layoutId="mobile-active" className="w-4 h-0.5 rounded-full bg-primary" />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
