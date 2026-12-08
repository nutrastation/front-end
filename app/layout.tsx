import type { Metadata } from 'next';
import { Figtree } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import { MetaPixel } from '@/components/analytics/MetaPixel';
import './globals.css';

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-figtree',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: './',
  },
  title: {
    default: 'NutraStation | Organic Skincare & Superfoods Made in Pakistan',
    template: '%s | NutraStation',
  },
  description:
    '100% natural face masks, ubtans and organic superfoods made in Pakistan. Cash on Delivery nationwide with free delivery on orders above Rs 1,999.',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="min-h-screen bg-[var(--ns-surface)] text-[var(--ns-ink)] antialiased selection:bg-[var(--ns-green-100)] selection:text-[var(--ns-green)]">
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
