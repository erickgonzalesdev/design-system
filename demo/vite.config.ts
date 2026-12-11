import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: path.join(root, "public"),
  resolve: {
    alias: {
      "@": root,
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
  },
});
