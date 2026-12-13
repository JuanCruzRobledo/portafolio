// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://juancruzrobledo.com.ar",
  output: "static",
  adapter: vercel({
    webAnalytics: { enabled: false },
    imageService: true,
  }),
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    mdx(),
    sitemap({
      // The moved pages only redirect, so they stay out of the sitemap.
      // "/" only redirects to the language home, so it stays out too.
      filter: (page) =>
        new URL(page).pathname !== "/" &&
        !/\/(es|en)\/(projects|skills|teaching|contact)\/$/.test(page) &&
        !/\/(es|en)\/v\//.test(page),
      lastmod: new Date(),
      i18n: { defaultLocale: "es", locales: { es: "es-AR", en: "en-US" } },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  experimental: {
    clientPrerender: true,
  },
});
