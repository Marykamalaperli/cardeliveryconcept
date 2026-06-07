import type { Site, Socials } from './types';

export const SITE: Site = {
  COMPANY_NAME: 'Concept Photography',
  LEGAL_NAME: 'CONCEPT PHOTOGRAPHY',
  TITLE: 'Automotive Delivery Videography & Event Films | Cinematic Car & Bike Delivery Video Production',
  DESCRIPTION: 'Professional car and bike delivery videographer in Hyderabad. High-quality event filming, dynamic reveal videos, and cinematic automotive edits. Contact us for stunning delivery videos that capture the excitement and emotion of your special moments.',
  CANONICAL_URL: import.meta.env.DEV
    ? 'http://localhost:4321'
    : 'https://concept-photography.pages.dev',
  LOCALE: 'en',
  TELEPHONE: '9445559999',
  EMAIL: 'info@conceptphotography.com',
  ADDRESS: 'Hyderabad, India',

  OG_IMAGE: '/og-image.webp',

  TWITTER: {
    CREATOR: '@conceptphotography',
    CARD: 'summary_large_image',
  },
};

export const SOCIALS: Socials = [
  {
    NAME: 'Instagram',
    ICON: 'instagram',
    LABEL: `${SITE.COMPANY_NAME} on Instagram`,
    HREF: 'https://www.instagram.com/',
  },
  {
    NAME: 'Facebook',
    ICON: 'facebook',
    LABEL: `${SITE.COMPANY_NAME} on Facebook`,
    HREF: 'https://www.facebook.com/',
  },
  {
    NAME: 'Pinterest',
    ICON: 'pinterest',
    LABEL: `${SITE.COMPANY_NAME} on Pinterest`,
    HREF: 'https://www.pinterest.com/',
  },
  {
    NAME: 'Youtube',
    ICON: 'youtube',
    LABEL: `${SITE.COMPANY_NAME} on YouTube`,
    HREF: 'https://www.youtube.com/',
  },
];
