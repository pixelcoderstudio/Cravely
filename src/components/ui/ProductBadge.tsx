import type { Badge } from '../../types';

const styles: Record<Badge, string> = {
  Bestseller: 'bg-cravely text-white',
  Popular: 'bg-butter text-charcoal',
  New: 'bg-basil text-white',
  "Chef's Pick": 'bg-charcoal text-white',
  Spicy: 'bg-cravely-dark text-white',
  Signature: 'bg-white text-charcoal',
};

export function ProductBadge({ badge, className = '' }: { badge: Badge; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase shadow-sm ${styles[badge]} ${className}`}
    >
      {badge}
    </span>
  );
}
