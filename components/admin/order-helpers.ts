import { StoredOrder } from '@/lib/orders-store';
import { PRODUCTS } from '@/lib/seed-data';
import { formatPKR } from '@/lib/format';

export const ORDER_STATUS_CONFIG: Record<
  StoredOrder['status'],
  {
    label: string;
    badgeVariant: 'warning' | 'info' | 'purple' | 'success' | 'destructive' | 'secondary';
    dotClass: string;
  }
> = {
  pending: {
    label: 'Pending',
    badgeVariant: 'warning',
    dotClass: 'bg-amber-500',
  },
  confirmed: {
    label: 'Confirmed',
    badgeVariant: 'info',
    dotClass: 'bg-sky-500',
  },
  dispatched: {
    label: 'Dispatched',
    badgeVariant: 'purple',
    dotClass: 'bg-violet-500',
  },
  delivered: {
    label: 'Delivered',
    badgeVariant: 'success',
    dotClass: 'bg-emerald-500',
  },
  cancelled: {
    label: 'Cancelled',
    badgeVariant: 'destructive',
    dotClass: 'bg-red-500',
  },
  returned: {
    label: 'Returned',
    badgeVariant: 'secondary',
    dotClass: 'bg-zinc-500',
  },
};

export const ORDER_STATUS_LIST: StoredOrder['status'][] = [
  'pending',
  'confirmed',
  'dispatched',
  'delivered',
  'cancelled',
  'returned',
];

export function formatOrderDateTimePKT(isoDate: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(isoDate));
}

export function formatOrderShortDatePKT(isoDate: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(isoDate));
}

export function getProductImage(productId: string): string | null {
  const prod = PRODUCTS.find((p) => p.id === productId || p.slug === productId);
  return prod?.imageUrl || null;
}

export function getTotalUnits(order: StoredOrder): number {
  return order.items.reduce((acc, item) => acc + item.qty, 0);
}

export function buildCustomerWhatsAppUrl(order: StoredOrder): string {
  const trimmed = order.phone.trim();
  let cleanPhone = trimmed.replace(/[^0-9]/g, '');

  if (cleanPhone.startsWith('00')) {
    cleanPhone = cleanPhone.slice(2);
  } else if (cleanPhone.startsWith('920')) {
    cleanPhone = `92${cleanPhone.slice(3)}`;
  } else if (cleanPhone.startsWith('0')) {
    cleanPhone = `92${cleanPhone.slice(1)}`;
  } else if (/^3\d{9}$/.test(cleanPhone)) {
    cleanPhone = `92${cleanPhone}`;
  }

  const itemLines = order.items
    .map((item) => `• ${item.name} (${item.variantLabel}) × ${item.qty}`)
    .join('\n');

  const fullAddress = [order.address, order.address2, order.city]
    .filter(Boolean)
    .join(', ');

  const message = [
    `Assalam-o-Alaikum ${order.firstName}! This is NutraStation regarding your order #${order.orderNumber}.`,
    ``,
    `Items:`,
    itemLines,
    ``,
    `Total (Cash on Delivery): ${formatPKR(order.total)}`,
    `Delivery Address: ${fullAddress}`,
    ``,
    `Please reply YES to confirm dispatch!`,
  ].join('\n');

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
