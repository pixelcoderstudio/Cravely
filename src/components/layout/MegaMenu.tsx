import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import { FEATURED_OFFERS } from '../../data/offers';
import { FoodImage } from '../ui/FoodImage';
import { useStore } from '../../context/StoreContext';
import { money } from '../../utils/format';

interface MegaMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MegaMenu({ open, onClose }: MegaMenuProps) {
  const { addOfferToCart } = useStore();
  const offer = FEATURED_OFFERS[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full hidden border-b border-charcoal/10 bg-cream shadow-soft lg:block"
        >
          <div className="container-x grid grid-cols-12 gap-8 py-8">
            <div className="col-span-8">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-bold tracking-[0.16em] text-charcoal/50 uppercase">
                  Explore categories
                </p>
                <Link
                  to="/menu"
                  onClick={onClose}
                  className="group inline-flex items-center gap-1.5 text-sm font-bold text-cravely"
                >
                  View full menu
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-1 xl:grid-cols-3">
                {CATEGORIES.map((category) => {
                  const count = PRODUCTS.filter((p) => p.category === category.id).length;
                  return (
                    <Link
                      key={category.id}
                      to={`/menu?category=${category.id}`}
                      onClick={onClose}
                      className="group flex items-center gap-3 rounded-2xl p-2 transition hover:bg-white"
                    >
                      <span className="h-12 w-12 shrink-0 overflow-hidden rounded-full shadow-sm ring-2 ring-white">
                        <FoodImage
                          src={category.image}
                          alt={category.name}
                          width={200}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-display text-sm font-bold text-charcoal transition group-hover:text-cravely">
                          {category.name}
                        </span>
                        <span className="block text-xs text-charcoal/55">{count} dishes</span>
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-charcoal/8 pt-4">
                <Link
                  to="/menu?sort=popular"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-charcoal shadow-sm transition hover:bg-cravely hover:text-white"
                >
                  <Flame className="h-3.5 w-3.5" /> Bestsellers
                </Link>
                <Link
                  to="/menu?new=1"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-charcoal shadow-sm transition hover:bg-basil hover:text-white"
                >
                  <Sparkles className="h-3.5 w-3.5" /> New arrivals
                </Link>
                <Link
                  to="/menu?diet=vegan"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-charcoal shadow-sm transition hover:bg-basil hover:text-white"
                >
                  Plant-based
                </Link>
                <Link
                  to="/offers"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-charcoal shadow-sm transition hover:bg-cravely hover:text-white"
                >
                  Combo deals
                </Link>
              </div>
            </div>

            <div className="col-span-4">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-[2rem] bg-cravely">
                <FoodImage
                  src={offer.image}
                  alt={offer.title}
                  width={700}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="inline-flex rounded-full bg-butter px-3 py-1 text-[11px] font-bold tracking-wide text-charcoal uppercase">
                    {offer.badge}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-extrabold">{offer.title}</h3>
                  <p className="mt-1 text-sm text-white/80">{offer.tagline}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        addOfferToCart(offer);
                        onClose();
                      }}
                      className="rounded-full bg-white px-4 py-2 text-sm font-bold text-charcoal transition hover:bg-butter"
                    >
                      Add for {money(offer.price)}
                    </button>
                    <Link
                      to="/offers"
                      onClick={onClose}
                      className="text-sm font-bold text-white underline-offset-4 hover:underline"
                    >
                      All offers
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
