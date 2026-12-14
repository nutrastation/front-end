import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Layers,
  ArrowLeft,
  ExternalLink,
} from 'lucide-react';
import { requireAdminSession } from '@/lib/admin-auth-server';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminSession();
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-[260px] bg-white border-r border-[var(--ns-line)] p-6 flex flex-col justify-between shrink-0">
        <div className="flex flex-col gap-8">
          {/* Logo & Store Link */}
          <div className="flex items-center justify-between">
            <Link href="/" className="inline-block">
              <Image
                src="/brand/logo-dark.svg"
                alt="NutraStation"
                width={140}
                height={30}
                className="w-[140px] h-auto"
              />
            </Link>
            <span className="text-[11px] font-bold bg-[var(--ns-green-50)] text-[var(--ns-green)] px-2 py-0.5 rounded-full border border-[var(--ns-green-100)]">
              Admin
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5 text-[14.5px]">
            <Link
              href="/admin"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] font-semibold text-[var(--ns-ink)] hover:bg-[var(--ns-green-50)] hover:text-[var(--ns-green)] transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </Link>

            <Link
              href="/admin/orders"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] font-semibold text-[var(--ns-ink)] hover:bg-[var(--ns-green-50)] hover:text-[var(--ns-green)] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Orders</span>
            </Link>

            <Link
              href="/admin/products"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] font-semibold text-[var(--ns-ink)] hover:bg-[var(--ns-green-50)] hover:text-[var(--ns-green)] transition-colors"
            >
              <Package className="w-4 h-4" />
              <span>Products</span>
            </Link>

            <Link
              href="/admin/categories"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] font-semibold text-[var(--ns-ink)] hover:bg-[var(--ns-green-50)] hover:text-[var(--ns-green)] transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>Categories</span>
            </Link>
          </nav>
        </div>

        {/* Bottom Link to Live Store */}
        <div className="pt-6 border-t border-[var(--ns-line)]">
          <Link
            href="/"
            className="flex items-center justify-between text-[13.5px] font-medium text-[var(--ns-muted)] hover:text-[var(--ns-green)] transition-colors"
          >
            <span className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Store</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 max-w-[1200px]">{children}</main>
    </div>
  );
}
