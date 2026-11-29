interface BadgeProps {
  label: string;
  className?: string;
}

export function Badge({ label, className = '' }: BadgeProps) {
  // Guarantee that 'Bestseller' / 'Best Seller' is never rendered anywhere on the website
  if (!label || label.toLowerCase().includes('bestseller') || label.toLowerCase().includes('best seller')) {
    return null;
  }

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full bg-[var(--ns-green)] text-white text-[12.5px] font-medium tracking-wide ${className}`}
    >
      {label}
    </span>
  );
}
