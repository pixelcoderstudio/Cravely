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

function FoodListRow({ product, index }: { product: Product; index: number }) {
  const { addToCart, setQuickViewProduct, setCustomizerProduct } = useStore();
  const customizable = product.customizations.length > 0;
  const plantBased = product.dietary.includes('vegan') || product.dietary.includes('vegetarian');

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex items-stretch gap-3 rounded-[1.75rem] bg-white p-3 shadow-card ring-1 ring-charcoal/5 transition-shadow hover:shadow-soft sm:gap-4 sm:p-4"
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-1.5">
          {product.badge && <ProductBadge badge={product.badge} />}
          {product.spice >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-cravely-soft px-2 py-0.5 text-[10px] font-bold text-cravely-dark">
              <Flame className="h-3 w-3" /> Spicy
            </span>
          )}
          {plantBased && (
            <span className="inline-flex items-center gap-1 rounded-full bg-basil-soft px-2 py-0.5 text-[10px] font-bold text-basil">
              <Leaf className="h-3 w-3" /> Plant-based
            </span>
          )}
        </div>

        <h3 className="mt-2 font-display text-base leading-snug font-bold text-charcoal sm:text-lg">
          <Link to={`/dish/${product.slug}`} className="transition hover:text-cravely">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-charcoal/60 line-clamp-2">{product.description}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-3">
          <span className="font-display text-lg font-extrabold text-charcoal">{currency(product.price)}</span>
          {product.oldPrice && (
            <span className="text-xs text-charcoal/40 line-through">{currency(product.oldPrice)}</span>
          )}
          <Stars rating={product.rating} />
          <span className="inline-flex items-center gap-1 text-[11px] text-charcoal/50">
            <Clock className="h-3 w-3" /> {product.prepTime} min
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-charcoal px-4 text-xs font-bold text-white transition hover:bg-cravely active:scale-[0.97]"
          >
            <Plus className="h-3.5 w-3.5" /> Add to bag
          </button>
          {customizable && (
            <button
              type="button"
              onClick={() => setCustomizerProduct(product)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-beige px-3.5 text-xs font-bold text-charcoal transition hover:bg-cravely hover:text-white"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Customize
            </button>
          )}
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="grid h-9 w-9 place-items-center rounded-full bg-beige text-charcoal transition hover:bg-charcoal hover:text-white"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="h-4 w-4" />
          </button>
          <WishlistButton product={product} size="sm" className="bg-beige shadow-none" />
        </div>
      </div>

      <Link
        to={`/dish/${product.slug}`}
        className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[1.35rem] bg-beige sm:h-36 sm:w-40"
        aria-label={product.name}
      >
        <FoodImage
          src={product.image}
          alt={product.name}
          width={480}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
    </motion.article>
  );
}

/** Editorial list view of dishes — image on the right, details and actions on the left. */
export function FoodList({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-3 lg:grid-cols-2 lg:gap-4">
      {products.map((product, index) => (
        <FoodListRow key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
