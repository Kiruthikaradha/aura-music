export interface Song {
  id: number;
  song_name: string;
  artist: string;
  language: string;
  mood: string;
  audio_url: string;
  thumbnail: string;
}

export interface EmotionResponse {
  emotion: string;
  mapped_mood: string;
}
