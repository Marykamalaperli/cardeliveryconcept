// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { SITE } from "./src/consts";

import sitemap from "@astrojs/sitemap";
import favicons from "astro-favicons";

export default defineConfig({
  site: SITE.CANONICAL_URL,
  output: "static",

  build: {
    // 1. Outputs standard external CSS files. Bypasses buggy inline style browser restrictions 
    // and maximizes caching on Cloudflare edge nodes for sub-second page loads.
    inlineStylesheets: "never",
  },

  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'placehold.co' },
      { protocol: 'https', hostname: 'dummyimage.com' }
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

  integrations: [sitemap(), favicons()],

  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "object-src 'self'",
        "connect-src 'self'",
        "base-uri 'self'",
        // "img-src 'self' https://res.cloudinary.com/dellp9a4z/ https://images.unsplash.com https://placehold.co https://dummyimage.com data:",
        // "media-src 'self' https://res.cloudinary.com/dellp9a4z/",
        "img-src 'self' https://res.cloudinary.com/dellp9a4z/ https://res.cloudinary.com/dcnymdzis/ https://images.unsplash.com https://placehold.co https://dummyimage.com data:",
        "media-src 'self' https://res.cloudinary.com/dellp9a4z/ https://res.cloudinary.com/dcnymdzis/",
        "font-src 'self' data:",
        "frame-src 'self' https://www.google.com/",
        "worker-src 'self'",
        "manifest-src 'none'",
        "form-action 'self'",
      ],
      // 2. Strict, fully standards-compliant styling policy without brittle sha-256 hashes.
      // Trusts styles loaded from your own server/build bundle seamlessly across client routes.
      styleDirective: {
        resources: ["'self'"],
      },
      // 3. Allows Astro's lightweight router scripts to run your animations and transitions natively.
      scriptDirective: {
        resources: ["'self'", "'unsafe-inline'"],
      },
    },
  },
});