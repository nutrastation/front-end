'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';

export function WhatsAppFab() {
  const pathname = usePathname();
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923258960036';

  // Per §4 & §5: Hidden on /checkout
  if (pathname.startsWith('/checkout')) {
    return null;
  }

  return (
    <a
      href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
        'Hi NutraStation! I would like to inquire about your products.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NutraStation on WhatsApp"
      className="fixed bottom-[22px] [[data-ns-sticky-bar='true']_&]:bottom-[88px] md:[[data-ns-sticky-bar='true']_&]:bottom-[22px] right-[18px] sm:right-[22px] z-40 w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-full bg-[var(--ns-whatsapp)] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"
    >
      <MessageCircle className="w-8 h-8 fill-white stroke-none" />
    </a>
  );
}
