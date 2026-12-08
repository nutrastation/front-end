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

export function trackMetaEvent(
  eventName: string,
  params?: Record<string, unknown>,
  eventId?: string
): void {
  if (!META_PIXEL_ID || typeof window === 'undefined') return;
  if (typeof window.fbq !== 'function') return;

  if (eventId) {
    window.fbq('track', eventName, params || {}, { eventID: eventId });
    return;
  }
  window.fbq('track', eventName, params || {});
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
  trackMetaEvent('ViewContent', {
    content_ids: [product.id],
    content_name: product.name,
    content_category: product.category || 'Skincare & Wellness',
    content_type: 'product',
    value: product.price,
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
  trackMetaEvent('AddToCart', {
    content_ids: [item.id],
    content_name: item.variantLabel
      ? `${item.name} (${item.variantLabel})`
      : item.name,
    content_type: 'product',
    value: item.price * Math.max(1, item.qty),
    currency: 'PKR',
  });
}

export function trackInitiateCheckout(summary: {
  contentIds: string[];
  numItems: number;
  value: number;
}): void {
  trackMetaEvent('InitiateCheckout', {
    content_ids: summary.contentIds,
    content_type: 'product',
    num_items: summary.numItems,
    value: summary.value,
    currency: 'PKR',
  });
}

export function trackPurchase(order: {
  orderNumber: string;
  contentIds: string[];
  numItems: number;
  value: number;
}): void {
  if (!META_PIXEL_ID || typeof window === 'undefined') return;

  const storageKey = `ns_meta_purchase_${order.orderNumber}`;
  try {
    if (window.sessionStorage.getItem(storageKey)) {
      return;
    }
    window.sessionStorage.setItem(storageKey, '1');
  } catch {
    // Ignore storage access errors in private browsing
  }

  trackMetaEvent(
    'Purchase',
    {
      content_ids: order.contentIds,
      content_type: 'product',
      num_items: order.numItems,
      value: order.value,
      currency: 'PKR',
    },
    order.orderNumber
  );
}

export function trackLead(details: { source: string }): void {
  trackMetaEvent('Lead', {
    content_name: details.source,
    currency: 'PKR',
  });
}
