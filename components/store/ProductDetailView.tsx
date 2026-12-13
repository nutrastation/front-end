'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import useEmblaCarousel from 'embla-carousel-react';
import {
  Check,
  Truck,
  Sparkles,
  MessageCircle,
  ChevronDown,
  ShoppingBag,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Product, ProductVariant } from '@/lib/seed-data';
import { useCartStore } from '@/lib/cart-store';
import { trackViewContent } from '@/lib/meta-pixel';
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
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>('benefits');

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: product.gallery.length > 1,
    duration: 25,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const trackedViewContentIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (trackedViewContentIdRef.current === product.id) return;
    trackedViewContentIdRef.current = product.id;

    trackViewContent({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.variants[0]?.price || 0,
    });
  }, [product.id, product.name, product.category, product.variants]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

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
        {/* Main image carousel: Square, white, outlined with gray shade, radius 30px, NO inner glow */}
        <div className="relative w-full aspect-square rounded-[24px] sm:rounded-[30px] border border-[#DFDFDF] bg-white overflow-hidden group select-none">
          <div
            ref={emblaRef}
            className="w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
          >
            <div className="flex h-full touch-pan-y">
              {product.gallery.map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  className="relative w-full h-full shrink-0 flex-[0_0_100%] min-w-0"
                >
                  <Image
                    src={img}
                    alt={`${product.name} slide ${i + 1}`}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Top-left label / badge pill (NO shadow, clean outline) */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 pointer-events-none">
            {product.badge && product.badge.toLowerCase() !== 'bestseller' && (
              <Badge label={product.badge} />
            )}
            <span className="px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#DFDFDF] text-[12.5px] font-semibold text-[var(--ns-ink)]">
              {product.subtitle.split(',')[0]}
            </span>
          </div>

          {/* Slide Navigation Chevrons if multiple images */}
          {product.gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollPrev();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 border border-[#DFDFDF] text-[var(--ns-ink)] flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:bg-white z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2]" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollNext();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 border border-[#DFDFDF] text-[var(--ns-ink)] flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:bg-white z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5 stroke-[2]" />
              </button>

              {/* Slide counter indicator */}
              <div className="absolute bottom-3 right-4 z-10 px-2.5 py-1 rounded-full bg-black/50 text-white text-[12px] font-medium backdrop-blur-xs">
                {selectedIndex + 1} / {product.gallery.length}
              </div>
            </>
          )}
        </div>

        {/* Thumbnails below: Outline of a gray shade, NO inner glow */}
        {product.gallery.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {product.gallery.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollTo(i)}
                className={`relative aspect-square rounded-[18px] bg-white overflow-hidden transition-all ${
                  selectedIndex === i
                    ? 'border-2 border-[#4B5563]'
                    : 'border border-[#DFDFDF] opacity-75 hover:opacity-100'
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
