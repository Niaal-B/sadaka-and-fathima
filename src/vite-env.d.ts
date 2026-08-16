/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_MAPS_URL: string;
  readonly VITE_YOUTUBE_MUSIC_URL: string;
  readonly VITE_GOOGLE_DRIVE_URL: string;
  readonly VITE_BRIDE_FATHER_NAME: string;
  readonly VITE_BRIDE_FATHER_PHONE: string;
  readonly VITE_GROOM_FATHER_NAME: string;
  readonly VITE_GROOM_FATHER_PHONE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
