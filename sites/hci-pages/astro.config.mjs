import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

/**
 * Static Astro site for Cloudflare Pages.
 * Serves the HCI gallery + `/r/*.json` registry for `npx shadcn add`.
 */
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || "https://hci-design-system.pages.dev",
  output: "static",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": root,
      },
    },
  },
});
