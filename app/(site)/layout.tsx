import type { Metadata } from 'next';
import { MetaPixel } from '@/components/analytics/MetaPixel';
import { ROOT_METADATA } from '@/lib/root-metadata';
import { figtree } from '@/lib/fonts';
import '../globals.css';

export const metadata: Metadata = ROOT_METADATA;

export default function SiteRootLayout({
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
