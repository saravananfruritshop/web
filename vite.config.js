import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build:single` makes one self-contained HTML file (used for previews).
const single = process.env.SINGLE === "1";

export default defineConfig({
  base: process.env.GITHUB_PAGES === "true" ? "/web/" : "/",
  plugins: [react(), single && viteSingleFile()].filter(Boolean),
  define: { __MEMORY_ROUTER__: JSON.stringify(single) },
  build: { assetsInlineLimit: single ? 100_000_000 : 4096 },
});
