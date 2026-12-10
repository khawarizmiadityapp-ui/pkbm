/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  readonly PUBLIC_API_BASE_URL?: string;
  readonly PUBLIC_API_TIMEOUT_MS?: string;
  readonly PUBLIC_MOODLE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
