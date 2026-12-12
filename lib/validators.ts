import { z } from 'zod';

// Permissive phone character check (optional leading +, digits, spaces, dashes, parens, dots)
export const phoneCharactersRegex = /^\+?[\d\s().-]+$/;

/**
 * Validates Pakistani mobile/landline formats (03..., 3..., 92..., +92..., +92 03..., 0092...)
 * as well as international phone numbers (+1..., +44..., +971..., 00..., etc.).
 */
export function isValidPhoneNumber(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || !phoneCharactersRegex.test(trimmed)) {
    return false;
  }

  const digits = trimmed.replace(/\D/g, '');

  // Reject trivial repeated-digit strings like 0000000 or 1111111111
  if (/^(\d)\1+$/.test(digits)) {
    return false;
  }

  // International IDD prefix "00..." allows 9..17 digits (e.g. 00923001234567 or 00971501234567)
  if (trimmed.startsWith('00')) {
    return digits.length >= 9 && digits.length <= 17;
  }

  // Allow +92 03xx xxxxxxx (13 digits with common accidental leading 0 after +92)
  if (/^\+?920[1-9]\d{8,10}$/.test(digits)) {
    return true;
  }

  // Standard E.164 & local numbers: 7 to 15 digits
  return digits.length >= 7 && digits.length <= 15;
}

export const checkoutFormSchema = z.object({
  phone: z
    .string()
    .trim()
    .refine(isValidPhoneNumber, {
      message:
        'Please enter a valid phone number (e.g. 0300 1234567, +92 300 1234567, or +44 / +1 international format)',
    }),
  email: z
    .string()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().optional().or(z.literal('')),
  country: z.literal('Pakistan').default('Pakistan'),
  address: z.string().min(5, 'Street address is required'),
  address2: z.string().optional().or(z.literal('')),
  city: z.string().min(2, 'Please select a city'),
  postalCode: z.string().optional().or(z.literal('')),
  shippingMethod: z.literal('standard').default('standard'),
  paymentMethod: z.literal('cod').default('cod'),
  notes: z.string().optional().or(z.literal('')),
});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

export const subscriberSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

export const reviewSchema = z.object({
  productId: z.string().min(1, 'Product is required'),
  productSlug: z.string().min(1, 'Product slug is required'),
  productName: z.string().min(1, 'Product name is required'),
  name: z.string().trim().min(2, 'Please enter your name').max(80),
  city: z.string().trim().min(2, 'Please enter your city').max(80),
  rating: z.coerce.number().int().min(1, 'Please select a star rating').max(5),
  title: z.string().trim().max(120).optional().or(z.literal('')),
  body: z
    .string()
    .trim()
    .min(10, 'Review must be at least 10 characters')
    .max(1500, 'Review cannot exceed 1500 characters'),
});
