import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import type { Product } from '../../types';
import { useStore } from '../../context/StoreContext';

interface WishlistButtonProps {
  product: Product;
  className?: string;
  size?: 'sm' | 'md';
}

export function WishlistButton({ product, className = '', size = 'md' }: WishlistButtonProps) {
  const { isWishlisted, toggleWishlist } = useStore();
  const active = isWishlisted(product.id);
  const dimensions = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.82 }}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleWishlist(product);
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      className={`grid ${dimensions} place-items-center rounded-full bg-white/95 shadow-sm backdrop-blur transition hover:bg-white ${className}`}
    >
      <Heart
        className={`h-4 w-4 transition-colors ${
          active ? 'fill-cravely text-cravely' : 'text-charcoal/70 hover:text-cravely'
        }`}
      />
    </motion.button>
  );
}
