'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/lib/seed-data';
import { CategoryTabs } from './CategoryTabs';
import { ProductGrid } from './ProductGrid';

interface HomeShopSectionProps {
  products: Product[];
}

const TABS = [
  { slug: 'all', name: 'All' },
  { slug: 'nutraglow', name: 'NutraGlow' },
  { slug: 'nutrahealth', name: 'NutraHealth' },
];

export function HomeShopSection({ products }: HomeShopSectionProps) {
  const [activeTab, setActiveTab] = useState('all');

  const filteredProducts =
    activeTab === 'all'
      ? products.filter((p) => !p.isCombo).slice(0, 8)
      : products.filter((p) => p.category === activeTab).slice(0, 8);

  return (
    <section className="pt-24 pb-16 ns-container">
      {/* Title & Intro (§5.1) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
            Shop our organic products
          </h2>
          <p className="text-[18px] text-[var(--ns-muted)] mt-1.5 max-w-[600px]">
            Natural skincare face masks and organic superfoods made in Pakistan for everyday wellness routines.
          </p>
        </div>

        {/* Tabs: All · NutraGlow · NutraHealth */}
        <CategoryTabs
          categories={TABS}
          activeCategory={activeTab}
          onSelectCategory={setActiveTab}
        />
      </div>

      {/* 4-col Grid */}
      <ProductGrid products={filteredProducts} />

      {/* Ghost button "View all products" (§5.1) */}
      <div className="mt-12 text-center">
        <Link
          href="/products"
          className="btn-secondary !min-h-[52px] !px-8 text-[16px]"
        >
          View all products
        </Link>
      </div>
    </section>
  );
}
