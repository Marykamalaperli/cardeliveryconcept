// src/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
// import { portfolioPhotos } from 'lib/portfolio-photos';

const legal = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/legal" }),
  schema: z.object({
    title: z.string(),
    lastUpdated: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.mdx', base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    // page: z.enum(['home', 'photos', 'Videos', 'blog-index', 'portfolio/videos']),
    description: z.string(),
    category: z.string(),
    audience: z.string(),
    date: z.coerce.date(),
    // heroImage: z.string().url(),
    heroImage: z.string(),
    heroImageAlt: z.string().optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

const portfolioPhotos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/portfolio-photos" }),
  schema: z.object({
    order: z.number().default(1),
    image: z.string().url(),
    altText: z.string().optional(),
    vehicleType: z.enum(['Car Delivery', 'Bike Delivery', 'Showroom Event']).default('Car Delivery'),
    gridClass: z.enum(['grid-small', 'grid-tall', 'grid-wide', 'grid-giant']).default('grid-small'),
  }),
});

const portfolioVideos = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/portfolio-videos" }),
  schema: z.object({
    order: z.number().default(1),
    youtubeId: z.string(),
    title: z.string(),
    description: z.string().optional(),
    publishedAt: z.coerce.date(),
    type: z.enum(['Car Delivery', 'Bike Delivery']).default('Car Delivery'),
    brand: z.string().optional(),
    channelTitle: z.string().default('Concept Photography Events'),
  }),
});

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

// One pre-seeded entry per real static page — see src/content/page-seo/*.json
// and src/lib/pageSeo.ts for the lookup helper.
const pageSeo = defineCollection({
  loader: glob({ pattern: '**/[^_]*.json', base: "./src/content/page-seo" }),
  schema: z.object({
    internalName: z.string(),
    page: z.enum(['home', 'portfolio-photos', 'portfolio-videos', 'blog-index']),
    seoTitle: z.string(),
    seoDescription: z.string(),
    ogImage: z.string().url().optional(),
    noindex: z.boolean().default(false),
  }),
});

export const collections = { legal, packages, blog, "portfolio-photos": portfolioPhotos, "portfolio-videos": portfolioVideos,pageSeo };
