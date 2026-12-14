import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ShoppingBag, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';
import { getAdminSession } from '@/lib/admin-auth-server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Sign In · NutraStation Orders Portal',
  robots: {
    index: false,
    follow: false,
  },
};

interface LoginPageProps {
  searchParams: Promise<{ next?: string; reason?: string }>;
}

export default async function AdminPortalLoginPage({
  searchParams,
}: LoginPageProps) {
  const session = await getAdminSession();
  if (session) {
    redirect('/adminportal');
  }

  const { next, reason } = await searchParams;

  return (
    <div className="min-h-screen bg-[#f1f1f2] text-zinc-950 flex flex-col">
      {/* Shopify-style Top Dark Backend Bar */}
      <header className="h-14 bg-[#1a1a1a] text-white border-b border-white/10">
        <div className="max-w-[1360px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/brand/logo-light.svg"
              alt="NutraStation"
              width={126}
              height={26}
              className="w-[120px] sm:w-[130px] h-auto object-contain"
            />
            <span className="h-4 w-[1px] bg-white/20" />
            <Badge className="bg-white/10 text-zinc-100 border-white/15">
              <ShoppingBag className="w-3 h-3 text-[var(--ns-whatsapp)]" />
              Orders Portal
            </Badge>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Storefront</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Centered Sign In Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <AdminLoginForm nextPath={next} reason={reason} />
      </main>
    </div>
  );
}
