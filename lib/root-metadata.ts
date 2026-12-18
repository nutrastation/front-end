import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const ROOT_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'NutraStation | Organic Skincare & Superfoods Made in Pakistan',
    template: '%s | NutraStation',
  },
  description:
    '100% natural face masks, ubtans and organic superfoods made in Pakistan. Cash on Delivery nationwide with free delivery on orders Rs. 1,999+.',
  keywords: [
    'NutraStation',
    'NutraGlow',
    'NutraHealth',
    'ubtan',
    'multani mitti',
    'turmeric powder',
    'organic skincare Pakistan',
    'Cash on delivery Pakistan',
  ],
  authors: [{ name: 'NutraStation' }],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: SITE_URL,
    siteName: 'NutraStation',
    title: 'NutraStation | Organic Skincare & Superfoods',
    description:
      'Glow that grows from the earth. Whole herbs, roots and clays. Made fresh in Pakistan.',
    images: [
      {
        url: '/brand/logo-dark.svg',
        width: 800,
        height: 600,
        alt: 'NutraStation',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};
