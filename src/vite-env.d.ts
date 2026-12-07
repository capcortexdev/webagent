/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CHAT_API_URL?: string;
  readonly VITE_CHAT_MODEL?: string;
  readonly VITE_CHAT_TEMPERATURE?: string;
  readonly VITE_CHAT_STREAM?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
