import adapter from "@sveltejs/adapter-vercel";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    sveltekit({
      // adapter-vercel writes Vercel's Build Output API (.vercel/output). Every page is prerendered to static HTML,
      // and prerendered redirects (old /stories/<slug> URLs) become real 308s in .vercel/output/config.json.
      adapter: adapter(),
      prerender: {
        // A broken internal link or a missing #anchor fails the build instead of shipping.
        handleHttpError: "fail",
        handleMissingId: "fail",
      },
    }),
  ],
});
