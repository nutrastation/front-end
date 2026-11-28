'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ShoppingBag, Search, Menu, X, MessageCircle } from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { MobileNav } from './MobileNav';

const NAV_LINKS = [
  { label: 'Shop all', href: '/collections/all' },
  { label: 'NutraGlow', href: '/collections/nutraglow' },
  { label: 'NutraHealth', href: '/collections/nutrahealth' },
  { label: 'NutraCare', href: '/collections/nutracare' },
  { label: 'Combos', href: '/collections/combos' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Header() {
  const pathname = usePathname();
  const { openCart, items } = useCartStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const totalItemsCount = items.reduce((acc, item) => acc + item.qty, 0);
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923000000000';

  return (
    <>
      <header className="sticky top-0 z-40 w-full h-[64px] sm:h-[80px] bg-white/96 backdrop-blur-md border-b border-[var(--ns-green-100)] transition-all">
        <div className="ns-container h-full flex items-center justify-between gap-4">
          {/* Left: Mobile burger (< 1100px) & Logo */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[var(--ns-ink)] hover:text-[var(--ns-green)] transition-colors"
              aria-label="Open mobile navigation menu"
            >
              <Menu className="w-6 h-6 stroke-[2.2]" />
            </button>

            <Link href="/" className="relative flex items-center shrink-0">
              <Image
                src="/brand/logo-dark.svg"
                alt="NutraStation"
                width={172}
                height={36}
                priority
                className="w-[136px] sm:w-[172px] h-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation (>= 1100px) */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[15px] font-medium transition-colors hover:text-[var(--ns-green)] relative py-1 ${
                    isActive
                      ? 'text-[var(--ns-ink)] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[var(--ns-ink)]'
                      : 'text-[var(--ns-ink)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* WhatsApp Pill button (hidden < 640px) */}
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                'Hi NutraStation! I would like to inquire about your products.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border-[1.5px] border-[var(--ns-green)] text-[14px] font-medium text-[var(--ns-green)] hover:bg-[var(--ns-green)] hover:text-white transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[var(--ns-whatsapp)]" />
              <span>WhatsApp us</span>
            </a>

            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="w-[44px] h-[44px] rounded-full flex items-center justify-center text-[var(--ns-ink)] hover:bg-[var(--ns-green-50)] hover:text-[var(--ns-green)] transition-colors"
              aria-label="Search products"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={openCart}
              className="relative w-[44px] h-[44px] rounded-full flex items-center justify-center text-[var(--ns-ink)] hover:bg-[var(--ns-green-50)] hover:text-[var(--ns-green)] transition-colors"
              aria-label={`Cart with ${totalItemsCount} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItemsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 bg-[var(--ns-green)] text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-xs">
                  {totalItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Input Bar */}
        {searchOpen && (
          <div className="w-full bg-white border-b border-[var(--ns-line)] px-4 py-3 shadow-md animate-in slide-in-from-top-2 duration-200">
            <div className="ns-container">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    window.location.href = `/collections/all?concern=${encodeURIComponent(
                      searchQuery.trim()
                    )}`;
                  }
                }}
                className="flex items-center gap-3"
              >
                <Search className="w-5 h-5 text-[var(--ns-muted)]" />
                <input
                  type="text"
                  placeholder="Search ubtan, turmeric, multani mitti, acne..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-transparent border-none text-[16px] outline-none text-[var(--ns-ink)] placeholder:text-[var(--ns-muted)]"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1 text-[var(--ns-muted)] hover:text-[var(--ns-ink)]"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer Sheet */}
      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        links={NAV_LINKS}
        waNumber={waNumber}
      />
    </>
  );
}
