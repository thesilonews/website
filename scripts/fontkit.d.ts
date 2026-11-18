// fontkit ships no types. build-wordmark.ts casts what it reads to its own narrow types.
declare module "fontkit" {
  export function openSync(path: string): unknown;
}
