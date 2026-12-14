import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Lock } from 'lucide-react';
import { Footer } from '@/components/store/Footer';

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[var(--ns-surface)]">
      {/* Minimal Header (§5.4: logo left, cart icon right) */}
      <header className="print:hidden w-full h-[70px] border-b border-[var(--ns-green-100)] bg-white/95 backdrop-blur-xs sticky top-0 z-30">
        <div className="ns-container h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/brand/logo-dark.svg"
              alt="NutraStation"
              width={150}
              height={32}
              priority
              className="w-[140px] sm:w-[155px] h-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-3 text-[13.5px] text-[var(--ns-muted)]">
            <div className="hidden sm:flex items-center gap-1.5 font-medium text-[var(--ns-green)]">
              <Lock className="w-4 h-4" />
              <span>Secure Cash on Delivery Checkout</span>
            </div>
            <Link
              href="/"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--ns-ink)] hover:bg-[var(--ns-green-50)] transition-colors"
              aria-label="Return to store"
            >
              <ShoppingBag className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Checkout Experience */}
      <main className="flex-1">{children}</main>

      {/* Footer (§4 & §5.4: identical on every page including checkout) */}
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
