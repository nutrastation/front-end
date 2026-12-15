'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  MessageCircle,
  Truck,
  ChevronDown,
  ShoppingBag,
} from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { formatPKR } from '@/lib/format';
import { isValidPhoneNumber } from '@/lib/validators';
import { isCapturableCheckoutPhone } from '@/lib/abandoned-checkout';
import { trackInitiateCheckout, trackPurchase } from '@/lib/meta-pixel';
import { OrderSummary } from '@/components/checkout/OrderSummary';

const ABANDONED_SESSION_KEY = 'ns_checkout_session_id';

const PAKISTAN_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Hyderabad',
  'Other',
];

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    getTotals,
    discountCode,
    applyDiscountCode,
    removeDiscountCode,
    clearCart,
  } = useCartStore();

  const totals = getTotals();
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';

  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [placedOrderNumber, setPlacedOrderNumber] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const initiatedCheckoutTrackedRef = useRef(false);
  const checkoutSessionIdRef = useRef<string>('');
  const captureTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastCapturedFingerprintRef = useRef<string>('');
  const orderCompletedRef = useRef(false);

  const getOrCreateCheckoutSessionId = () => {
    if (checkoutSessionIdRef.current) return checkoutSessionIdRef.current;
    try {
      const existing = sessionStorage.getItem(ABANDONED_SESSION_KEY);
      if (existing && existing.length >= 8) {
        checkoutSessionIdRef.current = existing;
        return existing;
      }
      const generated =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `nschk_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(ABANDONED_SESSION_KEY, generated);
      checkoutSessionIdRef.current = generated;
      return generated;
    } catch {
      const fallback = `nschk_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      checkoutSessionIdRef.current = fallback;
      return fallback;
    }
  };

  useEffect(() => {
    if (
      initiatedCheckoutTrackedRef.current ||
      placedOrderNumber ||
      items.length === 0
    ) {
      return;
    }
    initiatedCheckoutTrackedRef.current = true;
    trackInitiateCheckout({
      items: items.map((i) => ({ id: i.id, quantity: i.qty })),
      value: totals.total,
    });
  }, [items, totals.total, placedOrderNumber]);

  // Form state
  const [formData, setFormData] = useState({
    phone: '',
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    address2: '',
    city: '',
    postalCode: '',
    notes: '',
  });

  const buildAbandonedCapturePayload = () => {
    if (
      orderCompletedRef.current ||
      submitting ||
      placedOrderNumber ||
      items.length === 0 ||
      !isCapturableCheckoutPhone(formData.phone)
    ) {
      return null;
    }

    return {
      checkoutSessionId: getOrCreateCheckoutSessionId(),
      phone: formData.phone.trim(),
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      address: formData.address.trim(),
      address2: formData.address2.trim(),
      city: formData.city.trim(),
      discountCode: discountCode || '',
      items: items.map((i) => ({
        id: i.id,
        slug: i.slug,
        variantId: i.variantId,
        qty: i.qty,
      })),
    };
  };

  const sendAbandonedCapture = (payload: NonNullable<ReturnType<typeof buildAbandonedCapturePayload>>) => {
    const fingerprint = JSON.stringify(payload);
    if (fingerprint === lastCapturedFingerprintRef.current) return;
    lastCapturedFingerprintRef.current = fingerprint;

    fetch('/api/abandoned-checkouts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: fingerprint,
      keepalive: true,
    }).catch(() => {
      // Allow retry if network call failed
      if (lastCapturedFingerprintRef.current === fingerprint) {
        lastCapturedFingerprintRef.current = '';
      }
    });
  };

  const flushAbandonedCapture = () => {
    if (captureTimerRef.current) {
      clearTimeout(captureTimerRef.current);
      captureTimerRef.current = null;
    }
    const payload = buildAbandonedCapturePayload();
    if (payload) {
      sendAbandonedCapture(payload);
    }
  };

  useEffect(() => {
    const payload = buildAbandonedCapturePayload();
    if (!payload) return;

    const fingerprint = JSON.stringify(payload);
    if (fingerprint === lastCapturedFingerprintRef.current) return;

    if (captureTimerRef.current) {
      clearTimeout(captureTimerRef.current);
    }
    captureTimerRef.current = setTimeout(() => {
      captureTimerRef.current = null;
      sendAbandonedCapture(payload);
    }, 650);

    return () => {
      if (captureTimerRef.current) {
        clearTimeout(captureTimerRef.current);
        captureTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    formData.phone,
    formData.firstName,
    formData.lastName,
    formData.email,
    formData.address,
    formData.address2,
    formData.city,
    discountCode,
    items,
    submitting,
    placedOrderNumber,
  ]);

  useEffect(() => {
    const handleLeave = () => {
      flushAbandonedCapture();
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        flushAbandonedCapture();
      }
    };
    window.addEventListener('pagehide', handleLeave);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('pagehide', handleLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (placedOrderNumber) {
    return (
      <div className="ns-container py-24 max-w-[500px] mx-auto flex flex-col items-center text-center gap-4">
        <div className="w-12 h-12 rounded-full border-3 border-[var(--ns-green)] border-t-transparent animate-spin" />
        <h1 className="text-[24px] font-black text-[var(--ns-ink)]">
          Order #{placedOrderNumber} confirmed!
        </h1>
        <p className="text-[15px] text-[var(--ns-muted)]">
          Loading your shareable Cash on Delivery receipt...
        </p>
      </div>
    );
  }

  if (items.length === 0) {
      setErrorMessage('Your cart is empty.');
      return;
    }

    if (!isValidPhoneNumber(formData.phone)) {
      setErrorMessage(
        'Please enter a valid mobile or phone number (e.g. 0300 1234567, +92 300 1234567, or international format).'
      );
      return;
    }

    if (!formData.firstName.trim()) {
      setErrorMessage('Please enter your first name.');
      return;
    }

    if (!formData.address.trim()) {
      setErrorMessage('Please enter your delivery street address.');
      return;
    }

    if (!formData.city.trim() || formData.city.trim().length < 2) {
      setErrorMessage('Please select your city.');
      return;
    }

    if (captureTimerRef.current) {
      clearTimeout(captureTimerRef.current);
      captureTimerRef.current = null;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
            ...formData,
            country: 'Pakistan',
            paymentMethod: 'cod',
            shippingMethod: 'standard',
          },
          items,
          discountCode,
          checkoutSessionId: getOrCreateCheckoutSessionId(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setSubmitting(false);
        setErrorMessage(data.error || 'Failed to place order. Please try again.');
        return;
      }

      // Order created successfully!
      orderCompletedRef.current = true;
      if (captureTimerRef.current) {
        clearTimeout(captureTimerRef.current);
        captureTimerRef.current = null;
      }
      try {
        sessionStorage.removeItem(ABANDONED_SESSION_KEY);
      } catch {
        // Ignore storage errors
      }
      if (data.order) {
        trackPurchase({
          orderNumber: data.order.orderNumber,
          status: data.order.status,
          items: (data.order.items || []).map(
            (i: { productId: string; qty: number; unitPrice: number }) => ({
              id: i.productId,
              quantity: i.qty,
              itemPrice: i.unitPrice,
            })
          ),
          value: data.order.total,
        });
        try {
          sessionStorage.setItem(
            `ns_last_order_${data.orderNumber}`,
            JSON.stringify(data.order)
          );
        } catch {
          // Ignore storage quota errors
        }
      }
      setPlacedOrderNumber(data.orderNumber);
      clearCart();
      router.push(`/checkout/thank-you/${data.orderNumber}`);
    } catch {
      setSubmitting(false);
      setErrorMessage('Network connection error. Please try again.');
    }
  };

  // WhatsApp Express Checkout Message
  const waMessageLines = items.map(
    (i) => `• ${i.name} (${i.variantLabel}) x ${i.qty}`
  );
  const expressWaText = `Hi NutraStation! I would like to place an Express Cash on Delivery order:\n\n${waMessageLines.join(
    '\n'
  )}\n\nTotal: ${formatPKR(totals.total)}`;

  if (placedOrderNumber) {
    return (
      <div className="ns-container py-24 max-w-[500px] mx-auto flex flex-col items-center text-center gap-4">
        <div className="w-12 h-12 rounded-full border-3 border-[var(--ns-green)] border-t-transparent animate-spin" />
        <h1 className="text-[24px] font-black text-[var(--ns-ink)]">
          Order #{placedOrderNumber} confirmed!
        </h1>
        <p className="text-[15px] text-[var(--ns-muted)]">
          Loading your shareable Cash on Delivery receipt...
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="ns-container py-20 text-center max-w-[500px] mx-auto flex flex-col items-center gap-4">
        <ShoppingBag className="w-16 h-16 text-[var(--ns-muted)] stroke-1" />
        <h1 className="text-[28px] font-black text-[var(--ns-ink)]">
          Your cart is empty
        </h1>
        <p className="text-[16px] text-[var(--ns-muted)]">
          You need items in your cart before proceeding to checkout.
        </p>
        <Link href="/products" className="mt-2 btn-primary !min-h-[50px] !px-8">
          Browse our collection
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Mobile Summary Toggle (< 900px) (§5.4) */}
      <div className="lg:hidden bg-[var(--ns-green-50)] border-b border-[var(--ns-green-100)] px-4 py-3.5">
        <div className="ns-container flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMobileSummaryOpen(!mobileSummaryOpen)}
            className="flex items-center gap-2 text-[14.5px] font-bold text-[var(--ns-green)]"
          >
            <span>
              {mobileSummaryOpen ? 'Hide' : 'Show'} order summary
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                mobileSummaryOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          <span className="text-[18px] font-black text-[var(--ns-ink)]">
            {formatPKR(totals.total)}
          </span>
        </div>

        {mobileSummaryOpen && (
          <div className="ns-container pt-4 pb-2 animate-in slide-in-from-top-2">
            <OrderSummary
              items={items}
              totals={totals}
              discountCode={discountCode}
              onApplyDiscount={applyDiscountCode}
              onRemoveDiscount={removeDiscountCode}
            />
          </div>
        )}
      </div>

      {/* Two Column Desktop Layout (§5.4) */}
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left Column: Form (max 580px, right aligned on desktop) */}
        <div className="px-4 sm:px-10 py-10 lg:pr-14 flex justify-end">
          <div className="w-full max-w-[580px] flex flex-col gap-8">
            <div className="flex items-center justify-between text-[13.5px]">
              <Link
                href="/cart"
                className="font-semibold text-[var(--ns-green)] hover:underline"
              >
                ← Return to cart
              </Link>
              <Link
                href="/products"
                className="text-[var(--ns-muted)] hover:text-[var(--ns-ink)] transition-colors"
              >
                Continue shopping
              </Link>
            </div>
            {/* 1. Express Checkout: Full width WhatsApp button */}
            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                  expressWaText
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[54px] rounded-full bg-[var(--ns-whatsapp)] text-white font-semibold text-[16px] flex items-center justify-center gap-2 hover:brightness-105 transition-all shadow-xs"
              >
                <MessageCircle className="w-5 h-5 fill-white stroke-none" />
                <span>Express Order on WhatsApp</span>
              </a>

              {/* OR Divider */}
              <div className="flex items-center gap-3 my-2 text-[13px] text-[var(--ns-muted)] font-medium">
                <div className="flex-1 h-[1px] bg-[var(--ns-line)]" />
                <span>OR PAY CASH ON DELIVERY</span>
                <div className="flex-1 h-[1px] bg-[var(--ns-line)]" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              {/* 2. Contact Section */}
              <div className="flex flex-col gap-3">
                <h2 className="text-[19px] font-bold text-[var(--ns-ink)]">
                  1. Contact Information
                </h2>

                <div className="flex flex-col gap-3">
                  <div>
                    <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
                      Mobile number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="Your mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={flushAbandonedCapture}
                      className="w-full h-[54px] px-4 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-line)] text-[15px] outline-none focus:border-[var(--ns-green)] text-[var(--ns-ink)]"
                    />
                    <p className="text-[12px] text-[var(--ns-muted)] mt-1">
                      Accepts Pakistani (03xx, +92, 92) and international numbers. We message on WhatsApp to confirm before dispatch.
                    </p>
                  </div>

                  <div>
                    <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
                      Email address <span className="text-[var(--ns-muted)] font-normal">(optional)</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Your email address"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={flushAbandonedCapture}
                      className="w-full h-[54px] px-4 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-line)] text-[15px] outline-none focus:border-[var(--ns-green)] text-[var(--ns-ink)]"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Delivery Section */}
              <div className="flex flex-col gap-3">
                <h2 className="text-[19px] font-bold text-[var(--ns-ink)]">
                  2. Delivery Address
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
                      First name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={handleChange}
                      onBlur={flushAbandonedCapture}
                      className="w-full h-[54px] px-4 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-line)] text-[15px] outline-none focus:border-[var(--ns-green)]"
                    />
                  </div>

                  <div>
                    <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
                      Last name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleChange}
                      onBlur={flushAbandonedCapture}
                      className="w-full h-[54px] px-4 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-line)] text-[15px] outline-none focus:border-[var(--ns-green)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
                    Street Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="House / Flat / Street address"
                    value={formData.address}
                    onChange={handleChange}
                    onBlur={flushAbandonedCapture}
                    className="w-full h-[54px] px-4 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-line)] text-[15px] outline-none focus:border-[var(--ns-green)]"
                  />
                </div>

                <div>
                  <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
                    Apartment, area, landmark <span className="text-[var(--ns-muted)] font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    name="address2"
                    placeholder="Sector, Phase, Near landmark"
                    value={formData.address2}
                    onChange={handleChange}
                    onBlur={flushAbandonedCapture}
                    className="w-full h-[54px] px-4 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-line)] text-[15px] outline-none focus:border-[var(--ns-green)]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
                      City <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      onBlur={flushAbandonedCapture}
                      className="w-full h-[54px] px-4 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-line)] text-[15px] outline-none focus:border-[var(--ns-green)] cursor-pointer"
                    >
                      <option value="">Select city</option>
                      {PAKISTAN_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[13.5px] font-semibold text-[var(--ns-ink)] mb-1">
                      Postal code <span className="text-[var(--ns-muted)] font-normal">(optional)</span>
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      placeholder="e.g. 54000"
                      value={formData.postalCode}
                      onChange={handleChange}
                      className="w-full h-[54px] px-4 rounded-[12px] bg-white border-[1.5px] border-[var(--ns-line)] text-[15px] outline-none focus:border-[var(--ns-green)]"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Shipping Method */}
              <div className="flex flex-col gap-3">
                <h2 className="text-[19px] font-bold text-[var(--ns-ink)]">
                  3. Shipping Method
                </h2>

                <div className="p-4 rounded-[14px] border-[1.5px] border-[var(--ns-green)] bg-[var(--ns-green-50)]/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Truck className="w-5 h-5 text-[var(--ns-green)]" />
                    <div>
                      <p className="text-[14.5px] font-bold text-[var(--ns-ink)]">
                        Standard Courier Delivery
                      </p>
                      <p className="text-[12.5px] text-[var(--ns-muted)]">
                        Delivered in 2 to 5 working days across Pakistan
                      </p>
                    </div>
                  </div>
                  <span className="text-[15px] font-bold text-[var(--ns-green)]">
                    {totals.shipping === 0 ? 'FREE' : formatPKR(totals.shipping)}
                  </span>
                </div>
              </div>

              {/* 5. Payment Method */}
              <div className="flex flex-col gap-3">
                <h2 className="text-[19px] font-bold text-[var(--ns-ink)]">
                  4. Payment Method
                </h2>
                <p className="text-[13px] text-[var(--ns-muted)]">
                  All transactions are secure and encrypted.
                </p>

                <div className="rounded-[16px] border-[1.5px] border-[var(--ns-line)] overflow-hidden divide-y divide-[var(--ns-line)]">
                  {/* Active: Cash on Delivery (COD) */}
                  <div className="p-4 bg-[var(--ns-green-50)]/60">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-[2px] border-[var(--ns-green)] flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-[var(--ns-green)]" />
                      </div>
                      <span className="text-[15px] font-bold text-[var(--ns-ink)]">
                        Cash on Delivery (COD)
                      </span>
                    </div>

                    <div className="mt-3 pl-8 text-[13px] text-[var(--ns-muted-2)] leading-relaxed">
                      Pay with cash directly to the courier when your parcel arrives. We will confirm your order on WhatsApp prior to dispatch.
                    </div>
                  </div>

                  {/* Disabled: Debit or credit card */}
                  <div className="p-4 bg-neutral-50/70 flex items-center justify-between opacity-65 cursor-not-allowed">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border border-neutral-300" />
                      <span className="text-[14.5px] font-medium text-neutral-600">
                        Debit or credit card
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-neutral-200 text-neutral-600 text-[11.5px] font-semibold">
                      Coming soon
                    </span>
                  </div>

                  {/* Disabled: JazzCash / Easypaisa */}
                  <div className="p-4 bg-neutral-50/70 flex items-center justify-between opacity-65 cursor-not-allowed">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border border-neutral-300" />
                      <span className="text-[14.5px] font-medium text-neutral-600">
                        JazzCash / Easypaisa
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-neutral-200 text-neutral-600 text-[11.5px] font-semibold">
                      Coming soon
                    </span>
                  </div>

                  {/* Disabled: Bank transfer */}
                  <div className="p-4 bg-neutral-50/70 flex items-center justify-between opacity-65 cursor-not-allowed">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border border-neutral-300" />
                      <span className="text-[14.5px] font-medium text-neutral-600">
                        Direct Bank transfer
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-neutral-200 text-neutral-600 text-[11.5px] font-semibold">
                      Coming soon
                    </span>
                  </div>
                </div>
              </div>

              {/* Error Alert */}
              {errorMessage && (
                <div className="p-3.5 rounded-[12px] bg-red-50 border border-red-200 text-red-700 text-[14px]">
                  {errorMessage}
                </div>
              )}

              {/* 6. Primary Complete Order Button (§5.4: 58px) */}
              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-primary !min-h-[58px] text-[18px] font-bold shadow-md cursor-pointer disabled:opacity-50"
                >
                  {submitting
                    ? 'Confirming your order...'
                    : `Complete order · ${formatPKR(totals.total)}`}
                </button>

                <p className="text-center text-[13px] text-[var(--ns-muted)]">
                  You will pay <strong>{formatPKR(totals.total)}</strong> in cash when your parcel arrives.
                </p>

                {/* Policy links */}
                <div className="flex items-center justify-center gap-4 text-[12px] text-[var(--ns-muted)] mt-2">
                  <Link href="/policies/shipping" className="hover:underline">
                    Shipping policy
                  </Link>
                  <span>·</span>
                  <Link href="/policies/refund" className="hover:underline">
                    Refund policy
                  </Link>
                  <span>·</span>
                  <Link href="/policies/privacy" className="hover:underline">
                    Privacy policy
                  </Link>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Order Summary (bg --ns-green-50, sticky) */}
        <div className="hidden lg:block bg-[var(--ns-green-50)]/70 border-l border-[var(--ns-green-100)] px-10 py-10 sticky top-[70px] self-start h-[calc(100vh-70px)] overflow-y-auto">
          <div className="max-w-[460px]">
            <h2 className="text-[20px] font-black text-[var(--ns-ink)] mb-6">
              Order Summary ({items.reduce((acc, i) => acc + i.qty, 0)})
            </h2>
            <OrderSummary
              items={items}
              totals={totals}
              discountCode={discountCode}
              onApplyDiscount={applyDiscountCode}
              onRemoveDiscount={removeDiscountCode}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
