import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Flame, Leaf, Sparkles, Utensils, X } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { FoodImage } from '../ui/FoodImage';
import { ProductBadge } from '../ui/ProductBadge';
import { Stars } from '../ui/Stars';
import { QuantityStepper } from '../ui/QuantityStepper';
import { Button } from '../ui/Button';
import { useStore } from '../../context/StoreContext';
import { getCategory } from '../../data/categories';
import { currency } from '../../utils/format';

const SPICE_LABELS = ['Mild', 'Medium', 'Hot', 'Fiery'];

export function QuickViewModal() {
  const { quickViewProduct: product, setQuickViewProduct, addToCart, setCustomizerProduct } = useStore();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => setQuantity(1), [product?.id]);

  const close = () => setQuickViewProduct(null);

  return (
    <Modal open={!!product} onClose={close} maxWidth="max-w-4xl" label={product ? `Quick view: ${product.name}` : 'Quick view'}>
      {product && (
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden bg-beige md:aspect-auto md:min-h-[480px]">
            <FoodImage
              src={product.image}
              alt={product.name}
              width={900}
              className="h-full w-full object-cover"
              priority
            />
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.badge && <ProductBadge badge={product.badge} />}
            </div>
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold tracking-[0.14em] text-cravely uppercase">
                  {getCategory(product.category).name}
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-beige text-charcoal transition hover:bg-charcoal hover:text-white"
                aria-label="Close quick view"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <Stars rating={product.rating} reviews={product.reviews} />
              <span className="text-xs text-charcoal/45">Sample rating</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-charcoal/70">{product.longDescription}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-beige px-3 py-1.5 text-xs font-semibold text-charcoal">
                <Clock className="h-3.5 w-3.5 text-cravely" /> {product.prepTime} min
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-beige px-3 py-1.5 text-xs font-semibold text-charcoal">
                <Utensils className="h-3.5 w-3.5 text-cravely" /> {product.portion}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-beige px-3 py-1.5 text-xs font-semibold text-charcoal">
                <Sparkles className="h-3.5 w-3.5 text-cravely" /> {product.calories} kcal
              </span>
              {product.spice > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cravely-soft px-3 py-1.5 text-xs font-semibold text-cravely-dark">
                  <Flame className="h-3.5 w-3.5" /> {SPICE_LABELS[product.spice]}
                </span>
              )}
              {product.dietary.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-basil-soft px-3 py-1.5 text-xs font-semibold text-basil capitalize"
                >
                  <Leaf className="h-3 w-3" /> {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-6">
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-3xl font-extrabold text-charcoal">
                  {currency(product.price)}
                </span>
                <QuantityStepper value={quantity} onChange={setQuantity} />
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => {
                    addToCart(product, quantity);
                    close();
                  }}
                >
                  Add to bag · {currency(product.price * quantity)}
                </Button>
                {product.customizations.length > 0 && (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      setQuickViewProduct(null);
                      setCustomizerProduct(product);
                    }}
                  >
                    Customize
                  </Button>
                )}
              </div>

              <Link
                to={`/dish/${product.slug}`}
                onClick={close}
                className="group mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-cravely"
              >
                View full details
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
