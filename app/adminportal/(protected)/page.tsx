import type { Metadata } from 'next';
import { getAllOrders, isOrdersDatabaseConnected } from '@/lib/orders-store';
import { getAllFormSubmissions } from '@/lib/submissions-store';
import { requireAdminSession } from '@/lib/admin-auth-server';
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
  await requireAdminSession();
  const [orders, submissions] = await Promise.all([
    getAllOrders(),
    getAllFormSubmissions(),
  ]);
  const databaseConnected = isOrdersDatabaseConnected();

  return (
    <OrdersPortalClient
      initialOrders={orders}
      initialSubmissions={submissions}
      databaseConnected={databaseConnected}
    />
  );
}
