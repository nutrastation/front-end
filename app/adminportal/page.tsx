import type { Metadata } from 'next';
import { getAllOrders } from '@/lib/orders-store';
import { OrdersPortalClient } from '@/components/admin/OrdersPortalClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Orders Portal · NutraStation Admin',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPortalPage() {
  const orders = await getAllOrders();

  return <OrdersPortalClient initialOrders={orders} />;
}
