import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export function TopNavbar() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { email, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 glass-strong h-16 flex items-center justify-between px-4 md:px-6">
      <div className="flex-1 max-w-md">
        <motion.div
          animate={searchFocused ? { scale: 1.02 } : { scale: 1 }}
          className={`relative flex items-center rounded-xl transition-all duration-300 ${
            searchFocused ? "neon-glow" : ""
          }`}
        >
          <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search songs, moods..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/50 border border-transparent focus:border-primary/50 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </motion.div>
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative p-2 rounded-xl hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-all"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
        </motion.button>

        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-secondary/50 transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <User className="w-4 h-4 text-primary-foreground" />
            </div>
            <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${profileOpen ? "rotate-180" : ""}`} />
          </motion.button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                className="absolute right-0 top-12 w-48 glass rounded-xl p-2 space-y-1"
              >
                <button className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-secondary/50 text-foreground transition-all">
                  {email || "Profile"}
                </button>
                <button
                  className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-secondary/50 text-foreground transition-all"
                  onClick={() => void navigate({ to: "/settings" })}
                >
                  Preferences
                </button>
                <button
                  className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-secondary/50 text-foreground transition-all"
                  onClick={() => {
                    logout();
                    void navigate({ to: "/login" });
                  }}
                >
                  Sign Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
