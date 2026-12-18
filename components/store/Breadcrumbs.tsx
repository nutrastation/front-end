import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbsProps {
  items: { label: string; href?: string }[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-4">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13.5px] sm:text-[14px] text-[var(--ns-muted)]">
        <li>
          <Link href="/" className="hover:text-[var(--ns-ink)] transition-colors">
            Home
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center gap-1.5 min-w-0 max-w-full">
              <ChevronRight className="w-3.5 h-3.5 opacity-50 shrink-0" />
              {isLast || !item.href ? (
                <span className="text-[var(--ns-ink)] font-semibold truncate max-w-[190px] sm:max-w-none">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-[var(--ns-ink)] transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
