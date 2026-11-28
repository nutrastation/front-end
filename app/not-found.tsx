import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] ns-container flex flex-col items-center justify-center text-center py-20">
      <div className="w-20 h-20 rounded-full bg-[var(--ns-green-50)] text-[var(--ns-green)] flex items-center justify-center mb-6">
        <ShoppingBag className="w-10 h-10 stroke-[1.8]" />
      </div>

      <span className="text-[14px] font-bold text-[var(--ns-green)] uppercase tracking-wider">
        404 — Page Not Found
      </span>

      <h1 className="text-[clamp(32px,3.5vw,46px)] font-black text-[var(--ns-ink)] mt-2">
        We could not find that page
      </h1>

      <p className="text-[17px] text-[var(--ns-muted-2)] max-w-[480px] mt-3">
        The link may have moved or no longer exists. Browse our organic skincare and superfood collections below.
      </p>

      <div className="flex items-center gap-3 mt-8">
        <Link href="/" className="btn-primary !min-h-[50px] !px-8 text-[15px]">
          Return to home
        </Link>
        <Link
          href="/collections/all"
          className="btn-secondary !min-h-[50px] !px-8 text-[15px]"
        >
          View all products
        </Link>
      </div>
    </div>
  );
}
