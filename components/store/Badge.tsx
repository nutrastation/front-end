interface BadgeProps {
  label: 'Bestseller' | 'New' | 'Save 20%' | 'Save 33%' | string;
  className?: string;
}

export function Badge({ label, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full bg-[var(--ns-green)] text-white text-[12.5px] font-medium tracking-wide shadow-xs ${className}`}
    >
      {label}
    </span>
  );
}
