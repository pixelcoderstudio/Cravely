import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Eye, Flame, Leaf, Plus, SlidersHorizontal } from 'lucide-react';
import type { Product } from '../../types';
import { FoodImage } from '../ui/FoodImage';
import { ProductBadge } from '../ui/ProductBadge';
import { Stars } from '../ui/Stars';
import { WishlistButton } from './WishlistButton';
import { useStore } from '../../context/StoreContext';
import { currency } from '../../utils/format';

interface FoodCardProps {
  product: Product;
  className?: string;
}

export function FoodCard({ product, className = '' }: FoodCardProps) {
  const { addToCart, setQuickViewProduct, setCustomizerProduct } = useStore();
  const customizable = product.customizations.length > 0;
  const plantBased = product.dietary.includes('vegan') || product.dietary.includes('vegetarian');

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`group relative flex h-full flex-col rounded-[1.75rem] bg-white p-2.5 shadow-card ring-1 ring-charcoal/5 transition-shadow duration-300 hover:shadow-soft sm:p-3 ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-beige">
        <Link to={`/dish/${product.slug}`} className="block h-full w-full" aria-label={product.name}>
          <FoodImage
            src={product.image}
            alt={product.name}
            width={640}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
        </Link>

        <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-col items-start gap-1.5">
          {product.badge && <ProductBadge badge={product.badge} />}
          {product.spice >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-cravely-dark shadow-sm">
              <Flame className="h-3 w-3 fill-cravely text-cravely" /> Spicy
            </span>
          )}
          {plantBased && (
            <span
              className="grid h-6 w-6 place-items-center rounded-full bg-white/95 text-basil shadow-sm"
              title="Vegetarian / plant-based"
            >
              <Leaf className="h-3.5 w-3.5" />
            </span>
          )}
        </div>

        <WishlistButton product={product} className="absolute top-2.5 right-2.5" />

        <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/95 text-charcoal shadow-sm transition hover:bg-charcoal hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {customizable && (
          <button
            type="button"
            onClick={() => setCustomizerProduct(product)}
            className="absolute bottom-2.5 left-2.5 inline-flex h-9 items-center gap-1.5 rounded-full bg-white/95 px-3 text-[11px] font-bold text-charcoal shadow-sm transition hover:bg-cravely hover:text-white"
            aria-label={`Customize ${product.name}`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Customize</span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1.5 pt-3 pb-1">
        <div className="flex items-center justify-between gap-2">
          <Stars rating={product.rating} />
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-charcoal/55">
            <Clock className="h-3 w-3" /> {product.prepTime} min
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-base leading-snug font-bold text-charcoal sm:text-lg">
          <Link to={`/dish/${product.slug}`} className="transition hover:text-cravely">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 hidden text-sm leading-relaxed text-charcoal/60 line-clamp-2 sm:block">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-lg font-extrabold text-charcoal sm:text-xl">
              {currency(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-xs text-charcoal/40 line-through">{currency(product.oldPrice)}</span>
            )}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => addToCart(product, 1)}
            className="grid h-9 w-9 place-items-center rounded-full bg-charcoal text-white transition hover:bg-cravely sm:h-10 sm:w-auto sm:gap-1.5 sm:px-4"
            aria-label={`Add ${product.name} to bag`}
          >
            <Plus className="h-4 w-4" />
            <span className="hidden text-sm font-bold sm:inline">Add</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
