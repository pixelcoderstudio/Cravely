import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus, Search, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useLockBody } from '../../hooks/useLockBody';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { PRODUCTS } from '../../data/products';
import { CATEGORIES } from '../../data/categories';
import { ARTICLES } from '../../data/articles';
import { FoodImage } from '../ui/FoodImage';
import { currency } from '../../utils/format';

const POPULAR = ['Burger', 'Pizza', 'Vegan', 'Spicy', 'Ramen', 'Dessert', 'Healthy'];

/** Global search overlay with instant results across dishes, categories and articles. */
export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, addToCart } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useFocusTrap<HTMLDivElement>(isSearchOpen);
  const navigate = useNavigate();
  useLockBody(isSearchOpen);

  useEffect(() => {
    if (isSearchOpen) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
    setQuery('');
    return undefined;
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  const q = query.trim().toLowerCase();

  const products = useMemo(() => {
    if (!q) return [];
    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.ingredients.some((item) => item.toLowerCase().includes(q)) ||
        product.category.replace('-', ' ').includes(q) ||
        product.dietary.some((tag) => tag.includes(q)) ||
        (q === 'spicy' && product.spice >= 2)
    ).slice(0, 8);
  }, [q]);

  const categories = useMemo(
    () => (q ? CATEGORIES.filter((category) => category.name.toLowerCase().includes(q)) : []),
    [q]
  );

  const articles = useMemo(
    () => (q ? ARTICLES.filter((article) => article.title.toLowerCase().includes(q)).slice(0, 3) : []),
    [q]
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    navigate(`/menu?q=${encodeURIComponent(query.trim())}`);
  };

  const close = () => setSearchOpen(false);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          ref={dialogRef}
          className="fixed inset-0 z-[80] overflow-y-auto bg-cream/98 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          tabIndex={-1}
        >
          <div className="container-x py-6 sm:py-10">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-[0.16em] text-charcoal/50 uppercase">
                Search Cravely
              </p>
              <button
                type="button"
                onClick={close}
                className="grid h-10 w-10 place-items-center rounded-full bg-beige text-charcoal transition hover:bg-charcoal hover:text-white"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={submit} className="relative mt-5">
              <Search className="pointer-events-none absolute top-1/2 left-5 h-6 w-6 -translate-y-1/2 text-charcoal/40" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search dishes, ingredients or cravings…"
                aria-label="Search dishes, ingredients or cravings"
                className="h-16 w-full rounded-full bg-white pr-28 pl-14 font-display text-lg font-bold text-charcoal shadow-card placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:text-charcoal/40 focus:ring-2 focus:ring-cravely focus:outline-none sm:text-xl"
              />
              {query && (
                <button
                  type="submit"
                  className="absolute top-1/2 right-3 h-10 -translate-y-1/2 rounded-full bg-cravely px-4 text-sm font-bold text-white transition hover:bg-cravely-dark"
                >
                  Search
                </button>
              )}
            </form>

            {!q && (
              <div className="mt-8">
                <p className="text-xs font-bold tracking-[0.16em] text-charcoal/50 uppercase">
                  Popular searches
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {POPULAR.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-charcoal shadow-sm transition hover:bg-cravely hover:text-white"
                    >
                      {term}
                    </button>
                  ))}
                </div>

                <p className="mt-10 text-xs font-bold tracking-[0.16em] text-charcoal/50 uppercase">
                  Browse categories
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                  {CATEGORIES.slice(0, 7).map((category) => (
                    <Link
                      key={category.id}
                      to={`/menu?category=${category.id}`}
                      onClick={close}
                      className="group flex flex-col items-center rounded-3xl bg-white p-3 text-center shadow-card transition hover:-translate-y-1"
                    >
                      <span className="h-18 w-18 overflow-hidden rounded-full">
                        <FoodImage
                          src={category.image}
                          alt={category.name}
                          width={240}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                        />
                      </span>
                      <span className="mt-2 font-display text-sm font-bold text-charcoal">{category.short}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {q && (
              <div className="mt-8 space-y-8">
                {products.length === 0 && categories.length === 0 && articles.length === 0 && (
                  <div className="rounded-3xl bg-white p-10 text-center shadow-card">
                    <p className="font-display text-xl font-extrabold text-charcoal">
                      No dishes match “{query}”
                    </p>
                    <p className="mt-2 text-sm text-charcoal/60">
                      Try “burger”, “vegan”, “spicy” or browse the full menu.
                    </p>
                    <Link
                      to="/menu"
                      onClick={close}
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-cravely px-5 py-2.5 text-sm font-bold text-white"
                    >
                      Explore the menu <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}

                {categories.length > 0 && (
                  <div>
                    <p className="text-xs font-bold tracking-[0.16em] text-charcoal/50 uppercase">Categories</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {categories.map((category) => (
                        <Link
                          key={category.id}
                          to={`/menu?category=${category.id}`}
                          onClick={close}
                          className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-sm font-bold text-charcoal shadow-sm transition hover:bg-cravely hover:text-white"
                        >
                          <span className="h-8 w-8 overflow-hidden rounded-full">
                            <FoodImage src={category.image} alt="" width={120} className="h-full w-full object-cover" />
                          </span>
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {products.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold tracking-[0.16em] text-charcoal/50 uppercase">
                        Dishes · {products.length}
                      </p>
                      <button
                        type="button"
                        onClick={submit}
                        className="text-sm font-bold text-cravely hover:underline"
                      >
                        See all results
                      </button>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {products.map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-card"
                        >
                          <Link
                            to={`/dish/${product.slug}`}
                            onClick={close}
                            className="h-16 w-16 shrink-0 overflow-hidden rounded-xl"
                          >
                            <FoodImage src={product.image} alt={product.name} width={200} className="h-full w-full object-cover" />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <Link
                              to={`/dish/${product.slug}`}
                              onClick={close}
                              className="block truncate font-display text-sm font-bold text-charcoal hover:text-cravely"
                            >
                              {product.name}
                            </Link>
                            <p className="truncate text-xs text-charcoal/55">{product.description}</p>
                            <p className="mt-0.5 font-display text-sm font-extrabold text-charcoal">
                              {currency(product.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => addToCart(product, 1)}
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-charcoal text-white transition hover:bg-cravely"
                            aria-label={`Add ${product.name} to bag`}
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {articles.length > 0 && (
                  <div>
                    <p className="text-xs font-bold tracking-[0.16em] text-charcoal/50 uppercase">
                      From the journal
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {articles.map((article) => (
                        <Link
                          key={article.id}
                          to={`/journal/${article.slug}`}
                          onClick={close}
                          className="rounded-2xl bg-white p-4 shadow-card transition hover:-translate-y-0.5"
                        >
                          <span className="text-[10px] font-bold tracking-wider text-cravely uppercase">
                            {article.category}
                          </span>
                          <p className="mt-1 font-display text-sm font-bold text-charcoal">{article.title}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
