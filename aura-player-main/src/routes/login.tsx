import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { loginUser, registerUser } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = isRegisterMode
        ? await registerUser(email.trim(), password)
        : await loginUser(email.trim(), password);
      login(response.access_token, response.email);
      void navigate({ to: "/camera" });
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md min-h-[80vh] flex items-center justify-center">
      <div className="w-full glass rounded-3xl p-6 md:p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold gradient-text">
            {isRegisterMode ? "Create account" : "Welcome back"}
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Login to start mood-based music recommendations.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            required
            className="w-full rounded-xl border border-input bg-secondary/40 px-4 py-2.5 outline-none focus:border-primary"
          />
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            required
            minLength={6}
            className="w-full rounded-xl border border-input bg-secondary/40 px-4 py-2.5 outline-none focus:border-primary"
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-primary text-primary-foreground py-2.5 font-medium disabled:opacity-60"
          >
            {loading ? "Please wait..." : isRegisterMode ? "Register" : "Login"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setIsRegisterMode((value) => !value)}
          className="w-full text-sm text-primary"
        >
          {isRegisterMode ? "Already have an account? Login" : "New user? Create an account"}
        </button>
      </div>
    </div>
  );
}
