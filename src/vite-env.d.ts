/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string
  // tambahkan variabel env lainnya di sini jika ada
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
