import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://owlfoundry.org",
  output: "static",
  // Emit scripts and styles as files so the Content-Security-Policy in
  // public/_headers can stay at 'self' without 'unsafe-inline'.
  build: {
    inlineStylesheets: "never",
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith("/404/"),
    }),
  ],
});
