/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BACKEND_KEY: string
  readonly VITE_FRONTEND_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
