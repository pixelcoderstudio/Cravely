import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Flame, Leaf, ShoppingBag, SlidersHorizontal, Sparkles, Utensils } from 'lucide-react';
import type { Product } from '../../types';
import { Stars } from '../ui/Stars';
import { QuantityStepper } from '../ui/QuantityStepper';
import { Button } from '../ui/Button';
import { WishlistButton } from './WishlistButton';
import { useStore } from '../../context/StoreContext';
import { getCategory } from '../../data/categories';
import { currency } from '../../utils/format';

const SPICE_LABELS = ['Mild', 'Medium', 'Hot', 'Fiery'];

export function FoodDetails({ product }: { product: Product }) {
  const { addToCart, setCustomizerProduct } = useStore();
  const [quantity, setQuantity] = useState(1);
  const category = getCategory(product.category);

  return (
    <div>
      <Link
        to={`/menu?category=${product.category}`}
        className="text-xs font-bold tracking-[0.14em] text-cravely uppercase transition hover:text-cravely-dark"
      >
        {category.name}
      </Link>

      <h1 className="mt-2 font-display text-3xl leading-[1.05] font-extrabold text-balance text-charcoal sm:text-5xl">
        {product.name}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Stars rating={product.rating} reviews={product.reviews} size="md" />
        <span className="text-xs text-charcoal/45">Sample rating for demonstration</span>
      </div>

      <p className="mt-5 font-display text-3xl font-extrabold text-charcoal">{currency(product.price)}</p>

      <p className="mt-4 text-base leading-relaxed text-charcoal/75">{product.longDescription}</p>

      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-2xl bg-white p-3 shadow-card">
          <Clock className="h-4 w-4 text-cravely" />
          <p className="mt-2 text-[11px] font-semibold text-charcoal/50">Prep time</p>
          <p className="font-display text-sm font-bold text-charcoal">{product.prepTime} min</p>
        </div>
        <div className="rounded-2xl bg-white p-3 shadow-card">
          <Utensils className="h-4 w-4 text-cravely" />
          <p className="mt-2 text-[11px] font-semibold text-charcoal/50">Portion</p>
          <p className="font-display text-sm font-bold text-charcoal">{product.portion}</p>
        </div>
        <div className="rounded-2xl bg-white p-3 shadow-card">
          <Sparkles className="h-4 w-4 text-cravely" />
          <p className="mt-2 text-[11px] font-semibold text-charcoal/50">Energy</p>
          <p className="font-display text-sm font-bold text-charcoal">{product.calories} kcal</p>
        </div>
        <div className="rounded-2xl bg-white p-3 shadow-card">
          <Flame className="h-4 w-4 text-cravely" />
          <p className="mt-2 text-[11px] font-semibold text-charcoal/50">Spice level</p>
          <div className="flex items-center gap-1.5">
            <span className="font-display text-sm font-bold text-charcoal">{SPICE_LABELS[product.spice]}</span>
            <span className="flex gap-0.5" aria-hidden="true">
              {[1, 2, 3].map((level) => (
                <span
                  key={level}
                  className={`h-2 w-2 rounded-full ${level <= product.spice ? 'bg-cravely' : 'bg-beige'}`}
                />
              ))}
            </span>
          </div>
        </div>
      </div>

      {product.dietary.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.dietary.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-full bg-basil-soft px-3 py-1.5 text-xs font-semibold text-basil capitalize"
            >
              <Leaf className="h-3.5 w-3.5" /> {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <QuantityStepper value={quantity} onChange={setQuantity} />
        <Button
          variant="primary"
          size="lg"
          className="min-w-[200px] flex-1"
          onClick={() => addToCart(product, quantity)}
        >
          <ShoppingBag className="h-4 w-4" />
          Add to bag · {currency(product.price * quantity)}
        </Button>
        <WishlistButton product={product} className="h-13 w-13 shadow-card ring-1 ring-charcoal/8" />
      </div>

      {product.customizations.length > 0 && (
        <Button
          variant="outline"
          size="lg"
          className="mt-3 w-full"
          onClick={() => setCustomizerProduct(product)}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Customize this dish
        </Button>
      )}

      <div className="mt-8 space-y-5 border-t border-charcoal/8 pt-6">
        <div>
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-charcoal/50 uppercase">
            Ingredients
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.ingredients.map((ingredient) => (
              <span
                key={ingredient}
                className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-charcoal shadow-sm"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-charcoal/50 uppercase">
            Allergens
          </h2>
          <p className="mt-2 text-sm text-charcoal/70">
            {product.allergens.length > 0 ? product.allergens.join(', ') : 'No listed allergens'}
            <span className="mt-1 block text-xs text-charcoal/45">
              Demo data — see the{' '}
              <Link to="/allergen-info" className="font-semibold text-cravely underline-offset-2 hover:underline">
                allergen guide
              </Link>
              .
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
