'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { X, MessageCircle, ArrowRight, Search } from 'lucide-react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch?: () => void;
  links: { label: string; href: string }[];
  waNumber: string;
}

export function MobileNav({
  isOpen,
  onClose,
  onOpenSearch,
  links,
  waNumber,
}: MobileNavProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div className="fixed inset-y-0 left-0 w-full max-w-[340px] bg-white shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-left duration-250">
        <div className="p-6">
          <div className="flex items-center justify-between pb-6 border-b border-[var(--ns-line)]">
            <Link href="/" onClick={onClose}>
              <Image
                src="/brand/logo-dark.svg"
                alt="NutraStation"
                width={140}
                height={30}
                className="w-[140px] h-auto"
              />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="p-2 -mr-2 text-[var(--ns-ink)] hover:text-[var(--ns-green)] transition-colors"
              aria-label="Close navigation"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Quick Search Button in Mobile Nav */}
          {onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full mt-4 flex items-center gap-3 px-4 py-3 rounded-full bg-[var(--ns-green-50)] border border-[var(--ns-green-100)] text-[var(--ns-muted)] text-[14.5px] font-medium hover:text-[var(--ns-green)] hover:border-[var(--ns-green)] transition-colors"
            >
              <Search className="w-4 h-4 text-[var(--ns-green)]" />
              <span>Search products...</span>
            </button>
          )}

          {/* Navigation Links */}
          <nav className="mt-5 flex flex-col gap-1">
            {links.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={`flex items-center justify-between py-3 px-3 rounded-[12px] text-[17px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--ns-green-50)] text-[var(--ns-green)] font-semibold'
                      : 'text-[var(--ns-ink)] hover:bg-[var(--ns-green-50)]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-40" />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Help Section */}
        <div className="p-6 bg-[var(--ns-green-50)] border-t border-[var(--ns-green-100)]">
          <p className="text-[13.5px] text-[var(--ns-muted-2)] mb-3">
            Questions about our organic skincare or superfood powders?
          </p>
          <a
            href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
              'Hi NutraStation! I need help with an order.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[var(--ns-green)] text-white text-[15px] font-medium hover:bg-[var(--ns-green-hover)] transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-[var(--ns-whatsapp)]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
