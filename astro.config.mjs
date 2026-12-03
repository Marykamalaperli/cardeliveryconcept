// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { SITE } from "./src/consts";

import sitemap from "@astrojs/sitemap";
import favicons from "astro-favicons";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import cloudflare from "@astrojs/cloudflare";

import mdx from "@astrojs/mdx";

// `astro dev` never gets the adapter, so it runs in plain Node/Vite —
// no workerd, no CJS "module is not defined" errors. Build/preview/deploy do.
const isDev = process.argv.includes("dev");

export default defineConfig({
  site: SITE.CANONICAL_URL,
  output: "server",
  adapter: isDev ? undefined : cloudflare({ imageService: "compile" }),
  // adapter: cloudflare(),
  // output: isDev ? "static" : "server",
  // adapter: isDev ? undefined : cloudflare(),
  // adapter: cloudflare({
  //   mode: "standalone", // Required for deploying as a Cloudflare Worker
  // }),
  // adapter: isDev ? undefined : cloudflare({
  //   imageService: 'cloudflare',
  //   persistState: true,
  // }),
  build: {
    inlineStylesheets: "never",
  },

  image: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "placehold.co" },
      { protocol: "https", hostname: "dummyimage.com" },
      { protocol: "https", hostname: "www.cardeliveryvideos.com" },
      { protocol: "https", hostname: "cardeliveryvideos.com" },
      { protocol: "https", hostname: "concept-photography.pages.dev" },
      { protocol: "https", hostname: "media.cardeliveryvideos.com" },
    ],
  },

  fonts: [
    {
      provider: fontProviders.local(),
      name: "DMSans",
      cssVariable: "--font-dm-sans",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/DMSans.woff2"],
            weight: "normal",
            style: "normal",
            display: "swap",
          },
        ],
      },
    },
  ],

  integrations: [
  sitemap({
    filter: (page) =>
      !page.includes("/503") && !page.includes("/admin"),
  }),
  favicons(),
  react(),
  keystatic(),
  mdx(),
],

  // CSP removed from here — Astro auto-injects sha256 hashes which cause
  // unsafe-inline to be silently ignored by browsers (CSP spec §8.2).
  // All security headers are now managed in public/_headers instead.
});
