import { getCollection } from "astro:content";
import siteSettings from "../content/site-settings/index.json";

export async function getPageSeo(pageKey: string) {
  const entries = await getCollection("pageSeo");
  const match = entries.find((e) => e.data.page === pageKey);

  if (!match) {
    // Falls back to sitewide defaults if a page's entry is ever missing —
    // keeps the site from showing blank meta tags rather than erroring.
    return {
      seoTitle: siteSettings.defaultSeoTitle,
      seoDescription: siteSettings.defaultSeoDescription,
      ogImage: siteSettings.defaultOgImage,
      noindex: false,
    };
  }

  return {
    seoTitle: match.data.seoTitle,
    seoDescription: match.data.seoDescription,
    ogImage: match.data.ogImage || siteSettings.defaultOgImage,
    noindex: match.data.noindex,
  };
}
