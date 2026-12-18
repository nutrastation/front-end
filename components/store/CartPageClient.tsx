'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  Truck,
  Sparkles,
  Tag,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { formatPKR } from '@/lib/format';
import { FREE_DELIVERY_THRESHOLD } from '@/lib/pricing';
import { PRODUCTS } from '@/lib/seed-data';
import { validateDiscountCode } from '@/lib/data/products';
import { QtyStepper } from './QtyStepper';
import { Breadcrumbs } from './Breadcrumbs';

export function CartPageClient() {
  const {
    items,
    updateQty,
    removeItem,
    addItem,
    getTotals,
    discountCode,
    applyDiscountCode,
    removeDiscountCode,
    closeCart,
  } = useCartStore();

  const [hydrated, setHydrated] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [promoLoading, setPromoLoading] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  useEffect(() => {
    setHydrated(true);
    closeCart();
  }, [closeCart]);

  useEffect(() => {
    if (discountCode) {
      setCodeInput(discountCode);
    }
  }, [discountCode]);

  const totals = getTotals();
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';

  const singleUnitsNeeded = 5 - (totals.qualifyingUnitsCount % 5);
  const isBuy4Get1Unlocked = totals.freeUnitsCount > 0;
  const deliveryProgress = Math.min(
    100,
    Math.round((totals.afterDiscount / FREE_DELIVERY_THRESHOLD) * 100)
  );

  // Deterministic cross-sell suggestions from products not yet in the cart
  const recommendedProducts = useMemo(() => {
    if (items.length === 0) return [];
    const inCartIds = new Set(items.map((i) => i.id));
    const inCartCategories = new Set(
      items
        .map((item) => PRODUCTS.find((p) => p.id === item.id)?.category)
        .filter(Boolean)
    );
    const candidates = PRODUCTS.filter((p) => !inCartIds.has(p.id));
    const sameCategory = candidates.filter((p) =>
      inCartCategories.has(p.category)
    );
    const pool = sameCategory.length >= 2 ? sameCategory : candidates;
    return pool.slice(0, 2);
  }, [items]);

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    setPromoLoading(true);
    setPromoError('');
    setPromoSuccess('');

    const res = await validateDiscountCode(codeInput.trim());
    setPromoLoading(false);

    if (res.valid) {
      applyDiscountCode(
        codeInput.trim().toUpperCase(),
        res.value || 0,
        res.type || 'fixed'
      );
      setPromoSuccess(
        res.type === 'percent'
          ? `${res.value}% discount applied!`
          : `Rs ${res.value} discount applied!`
      );
    } else {
      setPromoError(res.message || 'Invalid discount code');
    }
  };

  const waMessageLines = items.map(
    (i) =>
      `• ${i.name} (${i.variantLabel}) x ${i.qty} = ${formatPKR(
        i.unitPrice * i.qty
      )}`
  );
  const waMessage = `Hi NutraStation! I would like to place an order via Cash on Delivery:\n\n${waMessageLines.join(
    '\n'
  )}\n\nSubtotal: ${formatPKR(totals.subtotal)}${
    totals.totalDiscount > 0
      ? `\nDiscounts: -${formatPKR(totals.totalDiscount)}`
      : ''
  }\nShipping: ${
    totals.shipping === 0 ? 'FREE' : formatPKR(totals.shipping)
  }\nTotal: ${formatPKR(totals.total)}`;

  if (!hydrated) {
    return (
      <div className="ns-container py-10">
        <div className="h-8 w-44 rounded-full bg-[var(--ns-green-50)] animate-pulse mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 h-64 rounded-[30px] border border-[var(--ns-line)] bg-white animate-pulse" />
          <div className="lg:col-span-4 h-64 rounded-[30px] border border-[var(--ns-line)] bg-[var(--ns-green-50)]/50 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="ns-container py-6 sm:py-8">
      <Breadcrumbs items={[{ label: 'Your Cart' }]} />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--ns-line)]">
        <div>
          <h1 className="text-[clamp(28px,3.2vw,40px)] font-black text-[var(--ns-ink)] flex items-center gap-3">
            <span>Your Cart</span>
            {totals.itemsCount > 0 && (
              <span className="text-[15px] font-bold px-3 py-1 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] border border-[var(--ns-green-100)]">
                {totals.itemsCount} item{totals.itemsCount === 1 ? '' : 's'}
              </span>
            )}
          </h1>
          <p className="text-[15px] text-[var(--ns-muted)] mt-1">
            Review your items, apply discount codes, and proceed to Cash on Delivery checkout.
          </p>
        </div>

        <Link
          href="/products"
          className="text-[14.5px] font-semibold text-[var(--ns-green)] hover:underline inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <span>Continue shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="py-16 sm:py-20 my-8 ns-card p-8 sm:p-12 text-center max-w-[540px] mx-auto flex flex-col items-center gap-4 ns-item-reveal">
          <div className="w-16 h-16 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] flex items-center justify-center">
            <ShoppingBag className="w-8 h-8 stroke-[1.8]" />
          </div>
          <h2 className="text-[24px] font-black text-[var(--ns-ink)]">
            Your cart is empty
          </h2>
          <p className="text-[15.5px] text-[var(--ns-muted)] max-w-[380px]">
            Explore our organic skincare masks, ubtans, superfood powders, and herbal blends to start your routine.
          </p>
          <Link
            href="/products"
            className="mt-2 btn-primary !min-h-[50px] !px-8 text-[15.5px]"
          >
            Explore all products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-8 items-start">
          {/* Left Column: Promotions + Items + Recommendations */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* Free Delivery + Buy 4 Get 1 Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[var(--ns-green-50)] border border-[var(--ns-green-100)] rounded-[20px] p-4 flex flex-col justify-between gap-2.5">
                <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[var(--ns-green)]">
                  <Truck className="w-4 h-4 shrink-0" />
                  <span>
                    {totals.freeDeliveryUnlocked
                      ? 'Delivery: FREE — Free delivery on orders Rs. 1,999+ unlocked!'
                      : `Add Rs. ${new Intl.NumberFormat('en-PK').format(
                          totals.amountAwayFromFreeDelivery
                        )} more for FREE delivery`}
                  </span>
                </div>
                <div className="w-full h-[6px] bg-[#DAF0E5] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--ns-green)] transition-all duration-300"
                    style={{ width: `${deliveryProgress}%` }}
                  />
                </div>
              </div>

              <div className="bg-[var(--ns-green-50)] border border-[var(--ns-green-100)] rounded-[20px] p-4 flex items-center gap-2.5 text-[13.5px] font-medium text-[var(--ns-green)]">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  {isBuy4Get1Unlocked
                    ? `Buy 4, Get 1 Free applied (${totals.freeUnitsCount} free item${
                        totals.freeUnitsCount > 1 ? 's' : ''
                      })!`
                    : `Add ${singleUnitsNeeded} more single product${
                        singleUnitsNeeded > 1 ? 's' : ''
                      } to get the lowest-priced item free.`}
                </span>
              </div>
            </div>

            {/* Cart Line Items Card */}
            <div className="ns-card bg-white overflow-hidden">
              <div className="hidden sm:grid grid-cols-12 gap-4 px-6 py-3.5 bg-[var(--ns-section-soft)] border-b border-[var(--ns-line)] text-[12px] font-bold uppercase tracking-wider text-[var(--ns-muted)]">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>

              <div className="divide-y divide-[var(--ns-line)]">
                {items.map((item, idx) => (
                  <div
                    key={item.variantId}
                    style={{ animationDelay: `${Math.min(idx * 45, 220)}ms` }}
                    className="ns-item-reveal p-5 sm:px-6 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                  >
                    {/* Product Info */}
                    <div className="sm:col-span-6 flex items-center gap-4 min-w-0">
                      <Link
                        href={`/products/${item.slug}`}
                        className="relative w-[84px] h-[84px] sm:w-[92px] sm:h-[92px] rounded-[16px] bg-white border border-[var(--ns-line)] overflow-hidden shrink-0 group"
                      >
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>

                      <div className="min-w-0 flex flex-col gap-1">
                        <Link
                          href={`/products/${item.slug}`}
                          className="text-[16px] font-bold text-[var(--ns-ink)] hover:text-[var(--ns-green)] truncate transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-[13px] text-[var(--ns-muted)]">
                          {item.variantLabel} · {formatPKR(item.unitPrice)}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(item.variantId)}
                          className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--ns-muted)] hover:text-red-600 transition-colors w-fit mt-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Quantity Stepper */}
                    <div className="sm:col-span-3 flex items-center justify-between sm:justify-center gap-4">
                      <span className="sm:hidden text-[13px] font-medium text-[var(--ns-muted)]">
                        Quantity
                      </span>
                      <QtyStepper
                        size="sm"
                        qty={item.qty}
                        onIncrease={() => updateQty(item.variantId, item.qty + 1)}
                        onDecrease={() => updateQty(item.variantId, item.qty - 1)}
                      />
                    </div>

                    {/* Line Total */}
                    <div className="sm:col-span-3 flex items-center justify-between sm:justify-end">
                      <span className="sm:hidden text-[13px] font-medium text-[var(--ns-muted)]">
                        Line Total
                      </span>
                      <span className="text-[16px] font-extrabold text-[var(--ns-ink)]">
                        {formatPKR(item.unitPrice * item.qty)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pairs Well With Recommendations */}
            {recommendedProducts.length > 0 && (
              <div className="pt-2">
                <h2 className="text-[18px] font-black text-[var(--ns-ink)] mb-3">
                  Pairs well with your routine
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recommendedProducts.map((product) => {
                    const variant = product.variants[0];
                    return (
                      <div
                        key={product.id}
                        className="ns-card p-4 bg-white flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Link
                            href={`/products/${product.slug}`}
                            className="relative w-[60px] h-[60px] rounded-[12px] overflow-hidden bg-white border border-[var(--ns-line)] shrink-0"
                          >
                            <Image
                              src={product.imageUrl}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </Link>
                          <div className="min-w-0">
                            <Link
                              href={`/products/${product.slug}`}
                              className="text-[14.5px] font-bold text-[var(--ns-ink)] hover:text-[var(--ns-green)] truncate block"
                            >
                              {product.name}
                            </Link>
                            <p className="text-[13px] text-[var(--ns-muted)]">
                              {variant.label} · {formatPKR(variant.price)}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            addItem({
                              id: product.id,
                              slug: product.slug,
                              name: product.name,
                              subtitle: product.subtitle,
                              variantId: variant.id,
                              variantLabel: variant.label,
                              unitPrice: variant.price,
                              imageUrl: product.imageUrl,
                              isCombo: product.isCombo,
                            })
                          }
                          className="px-4 py-1.5 rounded-full border-[1.5px] border-[var(--ns-green)] text-[13px] font-semibold text-[var(--ns-green)] hover:bg-[var(--ns-green)] hover:text-white transition-colors shrink-0 cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Order Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 ns-card p-6 sm:p-7 bg-[var(--ns-green-50)]/45 border-[var(--ns-green-100)] flex flex-col gap-5">
            <h2 className="text-[20px] font-black text-[var(--ns-ink)]">
              Order Summary
            </h2>

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="flex flex-col gap-2">
              <label
                htmlFor="cart-promo-input"
                className="text-[12.5px] font-semibold text-[var(--ns-ink)]"
              >
                Discount / Promo code
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-[var(--ns-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="cart-promo-input"
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Enter discount code"
                    className="w-full h-[44px] pl-10 pr-3 rounded-[12px] border-[1.5px] border-[var(--ns-line)] bg-white text-[14px] focus:border-[var(--ns-green)] outline-none"
                  />
                </div>
                {discountCode ? (
                  <button
                    type="button"
                    onClick={() => {
                      removeDiscountCode();
                      setCodeInput('');
                      setPromoSuccess('');
                      setPromoError('');
                    }}
                    className="h-[44px] px-4 rounded-[12px] bg-white border border-red-200 text-red-600 text-[13px] font-semibold hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={promoLoading}
                    className="h-[44px] px-5 rounded-[12px] bg-[var(--ns-ink)] text-white text-[13.5px] font-semibold hover:bg-[var(--ns-green)] transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {promoLoading ? '...' : 'Apply'}
                  </button>
                )}
              </div>
              {promoError && (
                <p className="text-[12.5px] text-red-600">{promoError}</p>
              )}
              {promoSuccess && (
                <p className="text-[12.5px] text-[var(--ns-green)] font-medium">
                  {promoSuccess}
                </p>
              )}
            </form>

            {/* Breakdown */}
            <div className="flex flex-col gap-2.5 text-[14.5px] pt-3 border-t border-[var(--ns-green-100)]">
              <div className="flex justify-between text-[var(--ns-muted-2)]">
                <span>Subtotal</span>
                <span className="font-semibold text-[var(--ns-ink)]">
                  {formatPKR(totals.subtotal)}
                </span>
              </div>

              {totals.buy4get1Discount > 0 && (
                <div className="flex justify-between text-[var(--ns-green)] font-semibold">
                  <span>Buy 4, Get 1 Free</span>
                  <span>-{formatPKR(totals.buy4get1Discount)}</span>
                </div>
              )}

              {totals.discountCodeAmount > 0 && (
                <div className="flex justify-between text-[var(--ns-green)] font-semibold">
                  <span>Promo ({discountCode})</span>
                  <span>-{formatPKR(totals.discountCodeAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-[var(--ns-muted-2)]">
                <span>Delivery</span>
                <span
                  className={`font-semibold ${
                    totals.shipping === 0
                      ? 'text-[var(--ns-green)] uppercase text-[13px]'
                      : 'text-[var(--ns-ink)]'
                  }`}
                >
                  {totals.shipping === 0 ? 'FREE' : formatPKR(totals.shipping)}
                </span>
              </div>

              <div className="flex justify-between items-center text-[17px] font-bold pt-3 mt-1 border-t border-[var(--ns-green-100)]">
                <span>Total (COD)</span>
                <span className="text-[22px] font-black text-[var(--ns-green)]">
                  {formatPKR(totals.total)}
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-2.5 pt-1">
              <Link
                href="/checkout"
                className="w-full btn-primary !min-h-[50px] !px-5 text-[15px] font-semibold whitespace-nowrap"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>

              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                  waMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-secondary !min-h-[48px] !px-5 text-[14.5px] whitespace-nowrap flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[var(--ns-whatsapp)] shrink-0" />
                <span>Express Order on WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-[12.5px] text-[var(--ns-muted)] pt-1">
              <ShieldCheck className="w-4 h-4 text-[var(--ns-green)] shrink-0" />
              <span>
                Cash on Delivery nationwide in 2–5 working days. Confirmed via WhatsApp before dispatch.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
