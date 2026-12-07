import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@hci/react": resolve(__dirname, "../packages/react/src/index.ts"),
      "@hci/css": resolve(__dirname, "../packages/css/hci-tokens.css"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
  },
});
