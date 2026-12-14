import type { Metadata } from 'next';
import { getProducts } from '@/lib/data/products';
import { HeroSlider } from '@/components/store/HeroSlider';
import { BenefitPills } from '@/components/store/BenefitPills';
import { HomeShopSection } from '@/components/store/HomeShopSection';
import { CollectionTiles } from '@/components/store/CollectionTiles';
import { ReviewsSection } from '@/components/store/ReviewsSection';
import { ComboCard } from '@/components/store/ComboCard';
import { ReelsRail } from '@/components/store/ReelsRail';
import { WhyBlocks } from '@/components/store/WhyBlocks';
import { ConcernChips } from '@/components/store/ConcernChips';
import { Newsletter } from '@/components/store/Newsletter';
import { SITE_URL, STORE_CONTACT, STORE_SAME_AS } from '@/lib/site';

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

export default async function HomePage() {
  const allProducts = await getProducts();
  const comboProducts = allProducts.filter((p) => p.isCombo);

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'NutraStation',
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-dark.svg`,
    email: STORE_CONTACT.email,
    telephone: '+923258960036',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        '2nd floor, Shaaf Arcade, opp. Birds Aviary, Sector C, Bahria Enclave',
      addressLocality: 'Islamabad',
      addressCountry: 'PK',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+923258960036',
      contactType: 'customer service',
      areaServed: 'PK',
      availableLanguage: ['English', 'Urdu'],
    },
    sameAs: STORE_SAME_AS,
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'NutraStation',
    url: SITE_URL,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* 1. Hero Slider (Full bleed) */}
      <HeroSlider />

      {/* 2. Benefit Pills (Overlapping hero bottom by 42px) */}
      <BenefitPills />

      {/* 3. Shop our organic products (Tabs + product grid) */}
      <HomeShopSection products={allProducts} />

      {/* 4. Two ranges, one philosophy (3 collection tiles) */}
      <CollectionTiles />

      {/* 5. Loved across Pakistan (Approved reviews) */}
      <ReviewsSection />

      {/* 6. Combos that save (combo cards) */}
      <section className="py-20 ns-container">
        <div className="mb-10 text-center sm:text-left">
          <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
            Combos that save
          </h2>
          <p className="text-[18px] text-[var(--ns-muted)] mt-1">
            Carefully curated gift boxes packed with our signature blends at up to 33% off.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {comboProducts.map((combo) => (
            <ComboCard key={combo.id} combo={combo} />
          ))}
        </div>
      </section>

      {/* 7. Real routines, real glow (UGC Reels Rail) */}
      <ReelsRail />

      {/* 8. Why NutraStation (4 Outlined White Blocks) */}
      <WhyBlocks />

      {/* 9. Shop by concern (Concern Chips) */}
      <ConcernChips />

      {/* 10. Newsletter */}
      <Newsletter />
    </div>
  );
}
