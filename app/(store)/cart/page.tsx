import type { Metadata } from 'next';
import { CartPageClient } from '@/components/store/CartPageClient';

export const metadata: Metadata = {
  title: 'Your Cart',
  description:
    'Review your NutraStation cart, apply promo codes, and complete Cash on Delivery checkout.',
};

export default function CartPage() {
  return <CartPageClient />;
}
