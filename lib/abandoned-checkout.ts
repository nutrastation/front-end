import { isValidPhoneNumber } from './validators';

export type AbandonedCheckoutStatus = 'abandoned' | 'converted';

export interface AbandonedCheckoutItem {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  unitPrice: number;
  qty: number;
}

export interface StoredAbandonedCheckout {
  id: string;
  checkoutSessionId: string;
  phone: string;
  name: string;
  email?: string;
  address: string;
  city: string;
  items: AbandonedCheckoutItem[];
  productAmount: number;
  delivery: number;
  totalCod: number;
  status: AbandonedCheckoutStatus;
  contacted: boolean;
  contactedAt?: string;
  orderId?: string;
  orderNumber?: string;
  convertedAt?: string;
  firstSeenAt: string;
  lastUpdatedAt: string;
}

export type MissingCheckoutField =
  | 'phone missing'
  | 'name missing'
  | 'address missing'
  | 'city missing';

/**
 * Checks whether a phone string is complete enough for abandoned checkout capture:
 * - Any valid Pakistani mobile (03xxxxxxxxx, 3xxxxxxxxx, +923xxxxxxxxx, 923xxxxxxxxx, 00923xxxxxxxxx, +9203xxxxxxxxx)
 * - Or a complete international number starting with + / 00 (>= 10 digits)
 */
export function isCapturableCheckoutPhone(raw: string): boolean {
  const trimmed = (raw || '').trim();
  if (!isValidPhoneNumber(trimmed)) return false;

  const digits = trimmed.replace(/\D/g, '');
  if (
    /^(?:0092|920|92|0)?3\d{9}$/.test(digits) ||
    /^(?:021|042|051|061|091)\d{7,8}$/.test(digits)
  ) {
    return true;
  }

  // Non-Pakistan international numbers require explicit international prefix & full length
  if ((trimmed.startsWith('+') || trimmed.startsWith('00')) && !digits.startsWith('92') && !digits.startsWith('0092')) {
    return digits.length >= 10 && digits.length <= 15;
  }

  return false;
}

/** Normalizes Pakistani and international numbers to digits for WhatsApp wa.me links and matching. */
export function normalizePhoneForWhatsApp(raw: string): string {
  let clean = (raw || '').trim().replace(/[^0-9]/g, '');

  if (clean.startsWith('00')) {
    clean = clean.slice(2);
  } else if (clean.startsWith('920')) {
    clean = `92${clean.slice(3)}`;
  } else if (clean.startsWith('0')) {
    clean = `92${clean.slice(1)}`;
  } else if (/^3\d{9}$/.test(clean)) {
    clean = `92${clean}`;
  }

  return clean;
}

/**
 * Computes exact missing/incomplete required checkout fields strictly from the currently saved record.
 * Never infers from transient client input history.
 */
export function getAbandonedMissingFields(
  record: Pick<StoredAbandonedCheckout, 'phone' | 'name' | 'address' | 'city'>
): MissingCheckoutField[] {
  const missing: MissingCheckoutField[] = [];

  if (!isValidPhoneNumber(record.phone || '')) {
    missing.push('phone missing');
  }
  if ((record.name || '').trim().length < 2) {
    missing.push('name missing');
  }
  if ((record.address || '').trim().length < 5) {
    missing.push('address missing');
  }
  if ((record.city || '').trim().length < 2) {
    missing.push('city missing');
  }

  return missing;
}

export function isAbandonedFormComplete(
  record: Pick<StoredAbandonedCheckout, 'phone' | 'name' | 'address' | 'city'>
): boolean {
  return getAbandonedMissingFields(record).length === 0;
}

function formatPlainNumber(amount: number): string {
  return new Intl.NumberFormat('en-PK').format(Math.max(0, Math.round(amount || 0)));
}

export function formatAbandonedItemsSummary(
  items: AbandonedCheckoutItem[]
): string {
  if (!items || items.length === 0) return 'NutraStation items';
  return items
    .map((item) =>
      item.variantLabel
        ? `${item.name} (${item.variantLabel}) x${item.qty}`
        : `${item.name} x${item.qty}`
    )
    .join(', ');
}

/**
 * Builds the exact WhatsApp message text & wa.me link based on whether required checkout fields are complete.
 * Never auto-sends; opens WhatsApp with prefilled text only.
 */
export function buildAbandonedWhatsAppUrl(
  record: StoredAbandonedCheckout
): string {
  const waPhone = normalizePhoneForWhatsApp(record.phone);
  const itemsText = formatAbandonedItemsSummary(record.items);
  const totalText = formatPlainNumber(record.totalCod);
  const missing = getAbandonedMissingFields(record);

  let message: string;
  if (missing.length > 0) {
    const missingNames = missing
      .map((m) => m.replace(/ missing$/, ''))
      .join(', ');
    message = `Assalam o Alaikum, aap ka NutraStation order adhoora reh gaya tha: ${itemsText}, total Rs. ${totalText} COD. Bas ${missingNames} reh gaya hai — yahin bhej dein to hum order confirm kar dete hain.`;
  } else {
    const addressLine = [record.address.trim(), record.city.trim()]
      .filter(Boolean)
      .join(', ');
    message = `Assalam o Alaikum, aap ka NutraStation order tayyar hai lekin place nahi hua: ${itemsText}, total Rs. ${totalText} COD, address: ${addressLine}. Confirm kar dein to hum dispatch kar dete hain.`;
  }

  return `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`;
}
