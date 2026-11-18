// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
  namespace App {}
}

interface ImportMetaEnv {
  /** "1" includes draft stories in a build (for review). Unset in production. */
  readonly VITE_SILO_DRAFTS?: string;
}

export {};
