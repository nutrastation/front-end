import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getOrderByNumber } from '@/lib/orders-store';
import { requireAdminSession } from '@/lib/admin-auth-server';
import { Button } from '@/components/ui/button';
import { OrderDetailContent } from '@/components/admin/OrderDetailContent';

export const dynamic = 'force-dynamic';

interface AdminPortalOrderPageProps {
  params: Promise<{ orderNumber: string }>;
}

export async function generateMetadata({
  params,
}: AdminPortalOrderPageProps): Promise<Metadata> {
  const { orderNumber } = await params;
  return {
    title: `Order #${orderNumber.toUpperCase()} · Orders Portal`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function AdminPortalOrderPage({
  params,
}: AdminPortalOrderPageProps) {
  await requireAdminSession();
  const { orderNumber } = await params;
  const order = await getOrderByNumber(orderNumber);

  if (!order) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/adminportal">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Orders</span>
          </Link>
        </Button>
      </div>

      <OrderDetailContent order={order} />
    </div>
  );
}
