import type { Metadata } from 'next';
import { MetaPixel } from '@/components/analytics/MetaPixel';
import { ROOT_METADATA } from '@/lib/root-metadata';
import { figtree } from '@/lib/fonts';
import '../globals.css';

export const metadata: Metadata = ROOT_METADATA;

const HOME_ONLINE_STORE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'OnlineStore',
  name: 'NutraStation',
  url: 'https://www.nutrastation.co',
  email: 'sales@nutrastation.co',
  telephone: '+923258960036',
  sameAs: [
    'https://www.instagram.com/nutrastation.co',
    'https://www.facebook.com/profile.php?id=61583178764997',
    'https://youtube.com/@nutrastation-co',
    'https://www.tiktok.com/@nutrastation.co',
    'https://www.daraz.pk/shop/mjtfu87a/',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+923258960036',
    contactType: 'customer service',
    areaServed: 'PK',
    availableLanguage: ['en', 'ur'],
  },
};

export default function HomeRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(HOME_ONLINE_STORE_JSON_LD, null, 2),
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--ns-surface)] text-[var(--ns-ink)] antialiased selection:bg-[var(--ns-green-100)] selection:text-[var(--ns-green)]">
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
