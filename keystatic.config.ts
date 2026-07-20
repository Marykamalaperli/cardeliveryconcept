// keystatic.config.ts
import { config, fields, collection } from "@keystatic/core";
import React from "react";

export default config({
  // storage: { kind: 'local' },
  // TEMPORARY FOR LOCAL TESTING: Force GitHub mode to see the login screen
  // storage: {
  //   kind: 'github',
  //   repo: 'ghouse-dev/concept-photography',
  //   clientId: (import.meta.env.PUBLIC_KEYSTATIC_GITHUB_CLIENT_ID || '') as string
  // },
  storage: import.meta.env.DEV
    ? { kind: "local" }
    : {
        kind: "github",
        repo: "ghouse-dev/concept-photography",
        clientId: (import.meta.env.PUBLIC_KEYSTATIC_GITHUB_CLIENT_ID ||
          "") as string,
      },
  // --- BRANDING & SIDEBAR CUSTOMIZATION ---
  ui: {
    brand: {
      name: "Car Delivery Videos Admin",
      mark: () => null,
      // Inline visual brand element replacing the Keystatic logo
      //   mark: () => React.createElement(
      //     'div',
      //     { style: { display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' } },
      //     React.createElement('span', { style: { letterSpacing: '0.05em' } }, 'CP ADMIN')
      //   ),
    },
    // Using a flat array instead of an object completely removes all sub-navigation grouping headers!
    // navigation: ["gallery", "packages", "blog"],
    navigation: ["packages"],
    // navigation: {
    //   // Create explicit structural sections on the sidebar menu panel
    //   'Media Management': ['gallery'],
    //   'Business & Offerings': ['packages'],
    //   'Content Marketing': ['blog'],
    // },
  },

  // --- DATA SCHEMA DEFINITIONS ---
  collections: {
    // 1. BLOG ENTRIES
    // blog: collection({
    //   label: 'Blog Posts',
    //   slugField: 'title',
    //   path: 'src/content/blog/*', // Keeps files nested neatly in your src/content directory
    //   format: { contentField: 'content' },
    //   schema: {
    //     title: fields.slug({ name: { label: 'Title' } }),
    //     publishDate: fields.date({ label: 'Published Date', defaultValue: { kind: 'today' } }),
    //     seoTitle: fields.text({ label: 'Meta Title Override', validation: { length: { max: 60 } } }),
    //     seoDescription: fields.text({ label: 'Meta Description', validation: { length: { max: 160 } } }),
    //     content: fields.mdx({ label: 'Post Content Body' }),
    //   },
    // }),

    // // 2. DELIVERIES AND EVENT FILES GALLERY
    // gallery: collection({
    //   label: 'Showcase Gallery',
    //   slugField: 'title',
    //   path: 'src/content/gallery/*',
    //   format: { data: 'json' },
    //   schema: {
    //     title: fields.slug({ name: { label: 'Delivery Title (e.g., Thar Roxx Delivery)' } }),
    //     vehicleType: fields.select({
    //       label: 'Vehicle Type',
    //       options: [{ label: 'Car', value: 'car' }, { label: 'Bike', value: 'bike' }],
    //       defaultValue: 'car',
    //     }),
    //     coverImage: fields.image({
    //       label: 'Featured Cover Image',
    //       directory: 'public/images/gallery',
    //       publicPath: '/images/gallery/',
    //     }),
    //     gridImages: fields.array(
    //       fields.image({
    //         label: 'Gallery Photo',
    //         directory: 'public/images/gallery',
    //         publicPath: '/images/gallery/',
    //       }),
    //       { itemLabel: () => 'Gallery Photo Item' }
    //     ),
    //   },
    // }),

    // 3. PHOTOGRAPHY PACKAGES
    // packages: collection({
    //   label: 'Pricing Packages',
    //   slugField: 'packageName',
    //   path: 'src/content/packages/*',
    //   format: { data: 'json' },
    //   schema: {
    //     packageName: fields.slug({ name: { label: 'Package Name' } }),
    //     price: fields.integer({ label: 'Price (INR)' }),
    //     subtitle: fields.text({ label: 'Subtitle Description' }),
    //     features: fields.array(fields.text({ label: 'Feature Item' }), {
    //       itemLabel: (props) => props.value || 'Package Benefit Feature',
    //     }),
    //   },
    // }),
    packages: collection({
      label: "Pricing Packages",
      slugField: "packageName",
      path: "src/content/packages/*",
      format: { data: "json" },
      schema: {
        packageName: fields.slug({
          name: { label: "Package Name (internal, used for the file slug)" },
        }),
        order: fields.integer({
          label: "Display Order",
          description: "Controls sort order and the 01 / 02 / 03 badge",
          defaultValue: 1,
        }),
        category: fields.select({
          label: "Category",
          options: [
            { label: "Car Delivery", value: "Car Delivery" },
            { label: "Bike Delivery", value: "Bike Delivery" },
          ],
          defaultValue: "Car Delivery",
        }),
        title: fields.text({
          label: "Package Title",
          description: 'e.g. "Photo + Video" or "Video Only"',
        }),
        price: fields.integer({
          label: "Price (INR)",
          description:
            "Numbers only, e.g. 6000 — ₹ and comma formatting are added automatically",
        }),
        image: fields.image({
          label: "Card Background Image",
          directory: "public/images/packages",
          publicPath: "/images/packages/",
        }),
        imageAlt: fields.text({ label: "Image Alt Text" }),
        features: fields.array(
          fields.object({
            icon: fields.select({
              label: "Icon",
              options: [
                { label: "Camera (Photography)", value: "camera" },
                { label: "Video Camera (Videography)", value: "video" },
                { label: "Film Reel (Video Editing)", value: "film" },
                { label: "Play Button (Edited Video)", value: "play" },
                { label: "Image Stack (RAW Photos)", value: "image" },
              ],
              defaultValue: "camera",
            }),
            label: fields.text({ label: "Feature Text" }),
          }),
          {
            label: "Features",
            itemLabel: (props) => props.fields.label.value || "New Feature",
          },
        ),
      },
    }),
  },
});
