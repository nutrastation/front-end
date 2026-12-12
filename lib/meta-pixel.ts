const RAW_META_PIXEL_ID = (
  process.env.NEXT_PUBLIC_META_PIXEL_ID || ''
).trim();

export const META_PIXEL_ID = /^\d+$/.test(RAW_META_PIXEL_ID)
  ? RAW_META_PIXEL_ID
  : '';

type FbqFn = ((
  command: 'init' | 'track' | 'trackCustom',
  eventOrPixelId: string,
  params?: Record<string, unknown>,
  options?: { eventID?: string }
) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
  }
}

interface PendingMetaEvent {
  eventName: string;
  params: Record<string, unknown>;
  eventId?: string;
}

const pendingEvents: PendingMetaEvent[] = [];
const firedPurchaseIds = new Set<string>();
let flushTimer: ReturnType<typeof setInterval> | null = null;
let flushAttempts = 0;
const MAX_FLUSH_ATTEMPTS = 200; // up to 10s @ 50ms intervals

function dispatchToFbq(item: PendingMetaEvent): boolean {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return false;
  }
  if (item.eventId) {
    window.fbq('track', item.eventName, item.params, { eventID: item.eventId });
  } else {
    window.fbq('track', item.eventName, item.params);
  }
  return true;
}

function flushPendingEvents(): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
    return;
  }
  while (pendingEvents.length > 0) {
    const next = pendingEvents[0];
    if (!dispatchToFbq(next)) break;
    pendingEvents.shift();
  }
  if (pendingEvents.length === 0 && flushTimer !== null) {
    clearInterval(flushTimer);
    flushTimer = null;
    flushAttempts = 0;
  }
}

function ensureFlushLoop(): void {
  if (flushTimer !== null || typeof window === 'undefined') return;
  flushAttempts = 0;
  flushTimer = setInterval(() => {
    flushAttempts += 1;
    flushPendingEvents();
    if (flushAttempts >= MAX_FLUSH_ATTEMPTS && flushTimer !== null) {
      clearInterval(flushTimer);
      flushTimer = null;
      flushAttempts = 0;
    }
  }, 50);
}

/** Fires a standard Meta Pixel event, queueing safely if fbq has not mounted yet. */
export function trackMetaEvent(
  eventName: string,
  params?: Record<string, unknown>,
  eventId?: string
): void {
  if (!META_PIXEL_ID || typeof window === 'undefined') return;

  const entry: PendingMetaEvent = {
    eventName,
    params: params || {},
    eventId,
  };

  if (dispatchToFbq(entry)) {
    flushPendingEvents();
    return;
  }

  pendingEvents.push(entry);
  ensureFlushLoop();
}

export function trackPageView(): void {
  trackMetaEvent('PageView');
}

export function trackViewContent(product: {
  id: string;
  name: string;
  category?: string;
  price: number;
}): void {
  const numericPrice = Number(product.price);
  if (!Number.isFinite(numericPrice)) return;

  trackMetaEvent('ViewContent', {
    content_ids: [product.id],
    content_name: product.name,
    content_category: product.category || 'Skincare & Wellness',
    content_type: 'product',
    value: numericPrice,
    currency: 'PKR',
  });
}

export function trackAddToCart(item: {
  id: string;
  name: string;
  variantLabel?: string;
  price: number;
  qty: number;
}): void {
  const quantity = Math.max(1, Math.round(Number(item.qty) || 1));
  const unitPrice = Number(item.price);
  if (!Number.isFinite(unitPrice) || unitPrice <= 0) return;

  trackMetaEvent('AddToCart', {
    content_ids: [item.id],
    content_name: item.variantLabel
      ? `${item.name} (${item.variantLabel})`
      : item.name,
    content_type: 'product',
    value: unitPrice * quantity,
    currency: 'PKR',
    contents: [{ id: item.id, quantity, item_price: unitPrice }],
    num_items: quantity,
  });
}

export function trackInitiateCheckout(summary: {
  items: { id: string; quantity: number }[];
  value: number;
}): void {
  if (!summary.items || summary.items.length === 0) return;

  const contents = summary.items
    .filter((i) => i.id)
    .map((i) => ({
      id: i.id,
      quantity: Math.max(1, Math.round(Number(i.quantity) || 1)),
    }));
  if (contents.length === 0) return;

  const numItems = contents.reduce((sum, i) => sum + i.quantity, 0);
  const numericValue = Number(summary.value);
  if (!Number.isFinite(numericValue) || numericValue <= 0) return;

  trackMetaEvent('InitiateCheckout', {
    content_ids: contents.map((i) => i.id),
    contents,
    num_items: numItems,
    value: numericValue,
    currency: 'PKR',
    content_type: 'product',
  });
}

function hasPurchaseFired(orderNumber: string): boolean {
  if (firedPurchaseIds.has(orderNumber)) return true;
  if (typeof window === 'undefined') return false;

  const storageKey = `ns_meta_purchase_${orderNumber}`;
  try {
    if (window.localStorage?.getItem(storageKey) === '1') {
      firedPurchaseIds.add(orderNumber);
      return true;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  try {
    if (window.sessionStorage?.getItem(storageKey) === '1') {
      firedPurchaseIds.add(orderNumber);
      return true;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return false;
}

function markPurchaseFired(orderNumber: string): void {
  firedPurchaseIds.add(orderNumber);
  if (typeof window === 'undefined') return;

  const storageKey = `ns_meta_purchase_${orderNumber}`;
  try {
    window.localStorage?.setItem(storageKey, '1');
  } catch {
    // Ignore storage write errors
  }
  try {
    window.sessionStorage?.setItem(storageKey, '1');
  } catch {
    // Ignore storage write errors
  }
}

export function trackPurchase(order: {
  orderNumber: string;
  status?: string;
  items: { id: string; quantity: number; itemPrice: number }[];
  value: number;
}): void {
  if (!META_PIXEL_ID || typeof window === 'undefined') return;

  const orderId = (order.orderNumber || '').trim().toUpperCase();
  if (!orderId) return;
  if (order.status === 'cancelled' || order.status === 'returned') return;

  const numericValue = Number(order.value);
  if (!Number.isFinite(numericValue) || numericValue <= 0) return;
  if (!order.items || order.items.length === 0) return;

  const contents = order.items
    .filter((i) => i.id)
    .map((i) => ({
      id: i.id,
      quantity: Math.max(1, Math.round(Number(i.quantity) || 1)),
      item_price: Number(i.itemPrice) || 0,
    }));
  if (contents.length === 0) return;

  if (hasPurchaseFired(orderId)) return;
  markPurchaseFired(orderId);

  const numItems = contents.reduce((sum, i) => sum + i.quantity, 0);

  trackMetaEvent(
    'Purchase',
    {
      value: numericValue,
      currency: 'PKR',
      content_ids: contents.map((i) => i.id),
      contents,
      num_items: numItems,
      content_type: 'product',
    },
    orderId
  );
}

export function trackLead(details: { source: string }): void {
  trackMetaEvent('Lead', {
    content_name: details.source,
    currency: 'PKR',
  });
}
