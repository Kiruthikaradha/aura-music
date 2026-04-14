import type { EmotionResponse, Song } from "@/types/music";

const API_BASE_URL = "http://127.0.0.1:5000";

function isEmotionResponse(value: unknown): value is EmotionResponse {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.emotion === "string" &&
    typeof candidate.mapped_mood === "string"
  );
}

function isSongArray(value: unknown): value is Song[] {
  if (!Array.isArray(value)) {
    return false;
  }

  return value.every((song) => {
    if (!song || typeof song !== "object") {
      return false;
    }
    const candidate = song as Record<string, unknown>;
    return (
      typeof candidate.id === "number" &&
      typeof candidate.song_name === "string" &&
      typeof candidate.artist === "string" &&
      typeof candidate.language === "string" &&
      typeof candidate.mood === "string" &&
      typeof candidate.audio_url === "string" &&
      typeof candidate.thumbnail === "string"
    );
  });
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  validator?: (data: unknown) => data is T,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
    ...options,
  });

  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      data && typeof data === "object" && "error" in data
        ? String((data as { error: unknown }).error)
        : `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  if (validator && !validator(data)) {
    throw new Error("Invalid API response format.");
  }

  return data as T;
}

export interface AuthResponse {
  access_token: string;
  email: string;
}

export function registerUser(email: string, password: string) {
  return request<AuthResponse>("/register", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function loginUser(email: string, password: string) {
  return request<AuthResponse>("/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function detectEmotion(imageBase64: string, token: string) {
  return request<EmotionResponse>(
    "/detect_emotion",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ image: imageBase64 }),
    },
    isEmotionResponse,
  );
}

export function fetchSongs(mood: string, language: string, token: string) {
  const query = new URLSearchParams({ mood, language }).toString();
  return request<Song[]>(
    `/songs?${query}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
    isSongArray,
  );
}

export function savePreference(language: string, token: string) {
  return request<{ message: string }>(
    "/save_preference",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ preferred_language: language }),
    },
  );
}

export function fetchUserProfile(token: string) {
  return request<{ email: string; preferred_language: string | null }>(
    "/user/profile",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
}
