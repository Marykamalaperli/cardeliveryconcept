import type { Site, Socials } from './types';
import businessInfo from './content/business-info/index.json';

// SITE.COMPANY_NAME, LEGAL_NAME, TELEPHONE, EMAIL, ADDRESS, and SOCIALS
// are now derived from the businessInfo singleton (Keystatic > Business
// Info), so editing them there updates the footer, header, and schema
// markup all at once — no more editing this file to change a phone number.
//
// TITLE, DESCRIPTION, CANONICAL_URL, LOCALE, OG_IMAGE, and TWITTER stay
// here as brand/marketing copy rather than "business listing" facts.
// Note: TITLE/DESCRIPTION are only ever used as a last-resort fallback —
// every real page now passes its own title/description via getPageSeo()
// or a blog post's own seoTitle/seoDescription, so these rarely render.

const PLATFORM_LABELS: Record<string, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
  pinterest: 'Pinterest',
};

const formattedAddress = [
  businessInfo.streetAddress,
  businessInfo.city,
  businessInfo.state && businessInfo.postalCode
    ? `${businessInfo.state} – ${businessInfo.postalCode}`
    : businessInfo.state || businessInfo.postalCode,
]
  .filter(Boolean)
  .join(', ');

export const SITE: Site = {
  COMPANY_NAME: businessInfo.name,
  LEGAL_NAME: businessInfo.legalName || businessInfo.name.toUpperCase(),
  TITLE: 'Automotive Delivery Videography & Event Films | Cinematic Car & Bike Delivery Video Production',
  DESCRIPTION: 'Professional car and bike delivery videographer in Hyderabad. High-quality event filming, dynamic reveal videos, and cinematic automotive edits. Contact us for stunning delivery videos that capture the excitement and emotion of your special moments.',
  CANONICAL_URL: import.meta.env.DEV
    ? 'http://localhost:4321'
    : 'https://concept-photography.pages.dev',
  LOCALE: 'en',
  TELEPHONE: businessInfo.phone,
  EMAIL: businessInfo.email,
  ADDRESS: formattedAddress,

  OG_IMAGE: '/og-image.webp',

  TWITTER: {
    CREATOR: '@conceptphotography',
    CARD: 'summary_large_image',
  },
};

export const SOCIALS: Socials = (businessInfo.socialLinks || []).map((social) => ({
  NAME: PLATFORM_LABELS[social.platform] || social.platform,
  ICON: social.platform,
  LABEL: `${SITE.COMPANY_NAME} on ${PLATFORM_LABELS[social.platform] || social.platform}`,
  HREF: social.url,
}));

