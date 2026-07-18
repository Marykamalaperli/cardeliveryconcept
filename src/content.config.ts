// import { defineCollection } from "astro:content";
// import { z } from "astro/zod";
// import { glob } from "astro/loaders";

// const legal = defineCollection({
//   loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/legal" }),
//   schema: z.object({
//     title: z.string(),
//     lastUpdated: z.string(),
//   }),
// });

// export const collections = { legal };

// src/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders'; // Modern loader mechanism for Astro v5/v6

const legal = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/legal" }),
  schema: z.object({
    title: z.string(),
    lastUpdated: z.string(),
  }),
});

// const blog = defineCollection({
//   loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blog" }),
//   schema: z.object({
//     title: z.string(),
//     publishDate: z.coerce.date(),
//     seoTitle: z.string().max(60).optional(),
//     seoDescription: z.string().max(160).optional(),
//   }),
// });

// const gallery = defineCollection({
//   loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/gallery" }),
//   schema: z.object({
//     title: z.string(),
//     vehicleType: z.enum(['car', 'bike']),
//     coverImage: z.string(),
//     gridImages: z.array(z.string()),
//   }),
// });

// const packages = defineCollection({
//   loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/packages" }),
//   schema: z.object({
//     packageName: z.string(),
//     price: z.number(),
//     subtitle: z.string(),
//     features: z.array(z.string()),
//   }),
// });

const packages = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/packages" }),
  schema: z.object({
    order: z.number().default(1),
    category: z.string(),
    title: z.string(),
    price: z.number(),
    image: z.string(),
    imageAlt: z.string().optional(),
    features: z.array(
      z.object({
        icon: z.enum(['camera', 'video', 'film', 'play', 'image']),
        label: z.string(),
      })
    ),
  }),
});

export const collections = { legal, packages };

