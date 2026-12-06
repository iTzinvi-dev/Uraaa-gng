import { defineConfig } from "vite";

export default defineConfig({
  // Project site on GitHub Pages: https://itzinvi-dev.github.io/Uraaa-gng/
  base: "/Uraaa-gng/",
  server: { host: true, port: 5173, allowedHosts: true },
  preview: { host: true, port: 4173, allowedHosts: true },
});
