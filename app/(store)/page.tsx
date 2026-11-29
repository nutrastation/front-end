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

export const revalidate = 60; // Revalidate every minute

export default async function HomePage() {
  const allProducts = await getProducts();
  const comboProducts = allProducts.filter((p) => p.isCombo);

  return (
    <div className="flex flex-col">
      {/* 1. Hero Slider (Full bleed) */}
      <HeroSlider />

      {/* 2. Benefit Pills (Overlapping hero bottom by 42px) */}
      <BenefitPills />

      {/* 3. Shop our organic products (Tabs + 8-product grid) */}
      <HomeShopSection products={allProducts} />

      {/* 4. Two ranges, one philosophy (3 collection tiles) */}
      <CollectionTiles />

      {/* 5. Loved across Pakistan (Approved reviews) */}
      <ReviewsSection />

      {/* 6. Combos that save (2 combo cards) */}
      <section className="py-20 ns-container">
        <div className="mb-10 text-center sm:text-left">
          <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
            Combos that save
          </h2>
          <p className="text-[18px] text-[var(--ns-muted)] mt-1">
            Carefully curated gift boxes packed with our signature blends at up to 33% off.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
