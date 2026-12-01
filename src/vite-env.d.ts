/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_MAPS_URL: string;
  readonly VITE_GOOGLE_MAPS_LINK: string;
  readonly VITE_RSVP_ENDPOINT: string;
  readonly VITE_YOUTUBE_MUSIC_URL: string;
  readonly VITE_YOUTUBE_MUSIC_START: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
