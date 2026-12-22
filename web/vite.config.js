import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The built pages go to ../site, which Cloudflare serves as it is.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
  build: { outDir: "../site", emptyOutDir: true, rollupOptions: { input: ["index.html", "help.html", "privacy.html"] } },
});
