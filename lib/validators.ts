import { z } from 'zod';

// Pakistan phone number validator (0300 1234567, 03001234567, +92 300 1234567, etc.)
export const pkPhoneRegex = /^(\+92|0)?3[0-9]{2}[-\s]?[0-9]{7}$/;

export const checkoutFormSchema = z.object({
  phone: z
    .string()
    .min(10, 'Please enter a valid Pakistani phone number')
    .regex(
      pkPhoneRegex,
      'Must be a valid Pakistan mobile number (e.g. 0300 1234567 or +92 300 1234567)'
    ),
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
  productId: z.string(),
  name: z.string().min(2, 'Name is required'),
  city: z.string().min(2, 'City is required'),
  rating: z.number().min(1).max(5),
  body: z.string().min(10, 'Review must be at least 10 characters'),
});
