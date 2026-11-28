'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Check,
  Truck,
  Sparkles,
  MessageCircle,
  ChevronDown,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import { Product, ProductVariant } from '@/lib/seed-data';
import { useCartStore } from '@/lib/cart-store';
import { formatPKR } from '@/lib/format';
import { QtyStepper } from './QtyStepper';
import { Badge } from './Badge';

interface ProductDetailViewProps {
  product: Product;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const router = useRouter();
  const { addItem } = useCartStore();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0]
  );
  const [selectedImage, setSelectedImage] = useState(
    product.gallery[0] || product.imageUrl
  );
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>('benefits');

  const toggleAccordion = (id: string) => {
    setOpenAccordion((prev) => (prev === id ? null : id));
  };

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        subtitle: product.subtitle,
        variantId: selectedVariant.id,
        variantLabel: selectedVariant.label,
        unitPrice: selectedVariant.price,
        imageUrl: product.imageUrl,
        isCombo: product.isCombo,
      },
      qty
    );
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/checkout');
  };

  const currentPrice = selectedVariant.price * qty;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-start">
      {/* 1. Left: Gallery (§5.3) */}
      <div className="flex flex-col gap-4">
        {/* Main image: Square, white, outlined, radius 30px */}
        <div className="relative w-full aspect-square rounded-[30px] border-[1.5px] border-[var(--ns-line)] bg-white overflow-hidden flex items-center justify-center p-6">
          <Image
            src={selectedImage}
            alt={product.name}
            fill
            priority
            className="object-cover"
          />

          {/* Top-left label / badge pill (§5.3) */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            {product.badge && <Badge label={product.badge} />}
            <span className="px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[var(--ns-line)] text-[12.5px] font-semibold text-[var(--ns-ink)] shadow-xs">
              {product.subtitle.split(',')[0]}
            </span>
          </div>
        </div>

        {/* Thumbnails below (outlined, active = green border) */}
        {product.gallery.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {product.gallery.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedImage(img)}
                className={`relative aspect-square rounded-[18px] bg-white border-[1.5px] overflow-hidden transition-all ${
                  selectedImage === img
                    ? 'border-[var(--ns-green)] ring-2 ring-[var(--ns-green)]/20'
                    : 'border-[var(--ns-line)] hover:border-[var(--ns-green)]/40'
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} thumbnail ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. Right: Sticky Info Panel (sticky top 24px) (§5.3) */}
      <div className="lg:sticky lg:top-24 flex flex-col gap-6">
        <div className="flex flex-col gap-2.5">
          {/* Category label */}
          <span className="text-[14px] font-semibold text-[var(--ns-green)] uppercase tracking-wider">
            {product.category}
          </span>

          {/* Title (clamp 30px to 40px, 900) */}
          <h1 className="text-[clamp(30px,2.8vw,40px)] font-black text-[var(--ns-ink)] leading-[1.15]">
            {product.name}
          </h1>

          {/* Short description */}
          <p className="text-[17px] text-[var(--ns-muted-2)] leading-relaxed">
            {product.description}
          </p>

          {/* Price + Pay on delivery */}
          <div className="flex items-center gap-3 pt-2">
            <span className="text-[28px] font-bold text-[var(--ns-ink)]">
              {formatPKR(selectedVariant.price)}
            </span>
            {selectedVariant.compareAtPrice && (
              <span className="text-[16px] text-[var(--ns-muted)] line-through">
                {formatPKR(selectedVariant.compareAtPrice)}
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] text-[12.5px] font-semibold border border-[var(--ns-green-100)]">
              Pay on delivery
            </span>
          </div>
        </div>

        {/* Variant Pills (active green border) */}
        {product.variants.length > 1 && (
          <div className="flex flex-col gap-2.5">
            <label className="text-[14px] font-semibold text-[var(--ns-ink)]">
              Select Size:
            </label>
            <div className="flex items-center gap-3 flex-wrap">
              {product.variants.map((v) => {
                const isSelected = selectedVariant.id === v.id;

                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`h-[44px] px-5 rounded-full text-[14px] font-semibold transition-all border-[1.5px] flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--ns-green-50)] text-[var(--ns-green)] border-[var(--ns-green)] shadow-xs'
                        : 'bg-white text-[var(--ns-ink)] border-[var(--ns-line)] hover:border-[var(--ns-green)]/50'
                    }`}
                  >
                    <span>{v.label}</span>
                    <span>·</span>
                    <span>{formatPKR(v.price)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Concern tags */}
        {product.helpsWith && product.helpsWith.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap text-[13.5px]">
            <span className="font-semibold text-[var(--ns-ink)]/70">
              Helps with:
            </span>
            {product.helpsWith.map((tag) => (
              <span
                key={tag}
                className="px-3 py-0.5 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] text-[12.5px] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons: Qty + Add to Cart + Buy Now (§5.3) */}
        <div className="flex flex-col gap-3 pt-2">
          <div className="flex items-center gap-3">
            <QtyStepper
              qty={qty}
              onIncrease={() => setQty((prev) => prev + 1)}
              onDecrease={() => setQty((prev) => Math.max(1, prev - 1))}
            />

            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 btn-secondary !min-h-[50px] text-[16px] flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Add to cart · {formatPKR(currentPrice)}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleBuyNow}
            className="w-full btn-primary !min-h-[54px] text-[17px] font-semibold flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Buy now, pay on delivery</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Outlined Offer Box (§5.3) */}
        <div className="rounded-[20px] border-[1.5px] border-[var(--ns-line)] bg-[var(--ns-green-50)]/50 p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3 text-[14px] text-[var(--ns-ink)] font-medium">
            <Sparkles className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
            <span>
              <strong>Buy 4, get 1 free:</strong> Mix & match any single products.
            </span>
          </div>
          <div className="flex items-center gap-3 text-[14px] text-[var(--ns-ink)] font-medium">
            <Truck className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
            <span>
              <strong>Free delivery:</strong> On orders over Rs 1,999 · 2–5 working days nationwide.
            </span>
          </div>
          <div className="flex items-center gap-3 text-[14px] text-[var(--ns-ink)] font-medium">
            <MessageCircle className="w-4 h-4 text-[var(--ns-whatsapp)] shrink-0" />
            <span>
              <strong>WhatsApp confirmed:</strong> Every order is confirmed on WhatsApp before dispatch.
            </span>
          </div>
        </div>

        {/* 4 Trust Ticks (§5.3) */}
        <div className="grid grid-cols-2 gap-3 py-1">
          <div className="flex items-center gap-2 text-[13.5px] text-[var(--ns-ink)] font-medium">
            <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
            <span>100% natural ingredients</span>
          </div>
          <div className="flex items-center gap-2 text-[13.5px] text-[var(--ns-ink)] font-medium">
            <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
            <span>Non GMO</span>
          </div>
          <div className="flex items-center gap-2 text-[13.5px] text-[var(--ns-ink)] font-medium">
            <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
            <span>Vegan formula</span>
          </div>
          <div className="flex items-center gap-2 text-[13.5px] text-[var(--ns-ink)] font-medium">
            <Check className="w-4 h-4 text-[var(--ns-green)] stroke-[2.5]" />
            <span>Cruelty free</span>
          </div>
        </div>

        {/* Accordions (§5.3: Benefits, How to use, Ingredients, Shipping and returns) */}
        <div className="border-t border-[var(--ns-line)] divide-y divide-[var(--ns-line)] pt-1">
          {/* 1. Benefits */}
          <div className="py-4">
            <button
              type="button"
              onClick={() => toggleAccordion('benefits')}
              className="w-full flex items-center justify-between text-left text-[16px] font-bold text-[var(--ns-ink)]"
            >
              <span>Benefits</span>
              <ChevronDown
                className={`w-5 h-5 text-[var(--ns-muted)] transition-transform duration-200 ${
                  openAccordion === 'benefits' ? 'rotate-180 text-[var(--ns-green)]' : ''
                }`}
              />
            </button>
            {openAccordion === 'benefits' && (
              <ul className="mt-3 flex flex-col gap-2 pl-4 list-disc text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
                {product.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </div>

          {/* 2. How to use */}
          <div className="py-4">
            <button
              type="button"
              onClick={() => toggleAccordion('how-to-use')}
              className="w-full flex items-center justify-between text-left text-[16px] font-bold text-[var(--ns-ink)]"
            >
              <span>How to use</span>
              <ChevronDown
                className={`w-5 h-5 text-[var(--ns-muted)] transition-transform duration-200 ${
                  openAccordion === 'how-to-use' ? 'rotate-180 text-[var(--ns-green)]' : ''
                }`}
              />
            </button>
            {openAccordion === 'how-to-use' && (
              <p className="mt-3 text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
                {product.howToUse}
              </p>
            )}
          </div>

          {/* 3. Ingredients */}
          <div className="py-4">
            <button
              type="button"
              onClick={() => toggleAccordion('ingredients')}
              className="w-full flex items-center justify-between text-left text-[16px] font-bold text-[var(--ns-ink)]"
            >
              <span>Ingredients</span>
              <ChevronDown
                className={`w-5 h-5 text-[var(--ns-muted)] transition-transform duration-200 ${
                  openAccordion === 'ingredients' ? 'rotate-180 text-[var(--ns-green)]' : ''
                }`}
              />
            </button>
            {openAccordion === 'ingredients' && (
              <p className="mt-3 text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
                {product.ingredients}
              </p>
            )}
          </div>

          {/* 4. Shipping and returns */}
          <div className="py-4">
            <button
              type="button"
              onClick={() => toggleAccordion('shipping')}
              className="w-full flex items-center justify-between text-left text-[16px] font-bold text-[var(--ns-ink)]"
            >
              <span>Shipping & returns</span>
              <ChevronDown
                className={`w-5 h-5 text-[var(--ns-muted)] transition-transform duration-200 ${
                  openAccordion === 'shipping' ? 'rotate-180 text-[var(--ns-green)]' : ''
                }`}
              />
            </button>
            {openAccordion === 'shipping' && (
              <p className="mt-3 text-[14.5px] text-[var(--ns-muted-2)] leading-relaxed">
                Nationwide Cash on Delivery across Pakistan in 2–5 working days. Orders above Rs 1,999 ship free. If damaged upon arrival, contact us on WhatsApp within 48 hours for immediate replacement.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
