import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
  useLocation,
} from "@tanstack/react-router";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { AppSidebar } from "@/components/AppSidebar";
import { TopNavbar } from "@/components/TopNavbar";
import { MusicPlayer } from "@/components/MusicPlayer";
import { AuthProvider } from "@/contexts/AuthContext";
import { MoodProvider } from "@/contexts/MoodContext";
import { MusicProvider } from "@/contexts/MusicContext";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold gradient-text">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">The page you're looking for doesn't exist.</p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 neon-glow">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "MoodPlay — Mood-Based Music Player" },
      { name: "description", content: "A premium mood-based music player that detects your emotions and plays the perfect soundtrack." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const location = useLocation();
  const isAuthScreen = location.pathname === "/login";

  return (
    <AuthProvider>
      <MoodProvider>
        <MusicProvider>
          <div className="min-h-screen relative">
            <AnimatedBackground />
            {!isAuthScreen && <AppSidebar />}
            <div
              className={`relative z-10 flex flex-col min-h-screen ${
                isAuthScreen ? "" : "md:ml-[240px]"
              }`}
            >
              {!isAuthScreen && <TopNavbar />}
              <main className="flex-1 px-4 md:px-6 py-6 pb-40">
                <Outlet />
              </main>
            </div>
            <MusicPlayer />
          </div>
        </MusicProvider>
      </MoodProvider>
    </AuthProvider>
  );
}
