import { createContext, useContext, useMemo, useState } from "react";

const TOKEN_STORAGE_KEY = "moodplay_token";
const EMAIL_STORAGE_KEY = "moodplay_email";

interface AuthContextType {
  token: string;
  email: string;
  isAuthenticated: boolean;
  login: (nextToken: string, nextEmail: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getStoredValue(key: string) {
  if (typeof window === "undefined") {
    return "";
  }
  return localStorage.getItem(key) ?? "";
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string>(() => getStoredValue(TOKEN_STORAGE_KEY));
  const [email, setEmail] = useState<string>(() => getStoredValue(EMAIL_STORAGE_KEY));

  const value = useMemo<AuthContextType>(
    () => ({
      token,
      email,
      isAuthenticated: token.length > 0,
      login: (nextToken, nextEmail) => {
        setToken(nextToken);
        setEmail(nextEmail);
        localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
        localStorage.setItem(EMAIL_STORAGE_KEY, nextEmail);
      },
      logout: () => {
        setToken("");
        setEmail("");
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(EMAIL_STORAGE_KEY);
      },
    }),
    [email, token],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return context;
}
