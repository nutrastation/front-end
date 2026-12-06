import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, ShoppingBag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { AdminLogoutButton } from '@/components/admin/AdminLogoutButton';
import { AdminIdleGuard } from '@/components/admin/AdminIdleGuard';
import { requireAdminSession } from '@/lib/admin-auth-server';

export default async function ProtectedAdminPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminSession();

  return (
    <div className="min-h-screen bg-[#f1f1f2] text-zinc-950 flex flex-col">
      <AdminIdleGuard />
      {/* Shopify-style Top Dark Backend Bar */}
      <header className="sticky top-0 z-40 h-14 bg-[#1a1a1a] text-white border-b border-white/10">
        <div className="max-w-[1360px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/adminportal" className="flex items-center gap-2.5">
              <Image
                src="/brand/logo-light.svg"
                alt="NutraStation"
                width={126}
                height={26}
                className="w-[115px] sm:w-[130px] h-auto object-contain"
              />
            </Link>
            <span className="h-4 w-[1px] bg-white/20" />
            <Badge className="bg-white/10 text-zinc-100 border-white/15 hover:bg-white/15">
              <ShoppingBag className="w-3 h-3 text-[var(--ns-whatsapp)]" />
              Orders Portal
            </Badge>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Storefront</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <span className="h-4 w-[1px] bg-white/15" />
            <AdminLogoutButton />
          </div>
        </div>
      </header>

      {/* Main Shopify Admin Workspace */}
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 py-6 sm:py-7">
        {children}
      </main>
    </div>
  );
}
