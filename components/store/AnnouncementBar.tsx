'use client';

import { useState, useEffect } from 'react';

const MESSAGES = [
  'Free delivery on orders above Rs 1,999',
  'Buy 4 products, get 1 free',
  'Cash on Delivery across Pakistan',
];

export function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Check for reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      role="region"
      aria-label="Announcement"
      className="w-full bg-[var(--ns-green)] text-white text-[14px] font-semibold tracking-normal text-center py-2 px-4 transition-all"
    >
      {/* Desktop view: show all three joined by dots */}
      <p className="hidden md:block">
        Free delivery on orders above Rs 1,999 · Buy 4 products, get 1 free · Cash on Delivery across Pakistan
      </p>

      {/* Mobile view: rotate through the three every 4s */}
      <p className="block md:hidden truncate transition-opacity duration-500">
        {MESSAGES[currentIndex]}
      </p>
    </div>
  );
}
