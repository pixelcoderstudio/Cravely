import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CartItemRow } from '../components/cart/CartItemRow';
import { OrderSummary } from '../components/cart/OrderSummary';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { FoodImage } from '../components/ui/FoodImage';
import { useSEO } from '../hooks/useSEO';
import { PRODUCTS } from '../data/products';
import { currency } from '../utils/format';

export default function Cart() {
  useSEO({
    title: 'Your Bag',
    description: 'Review your CRAVELY bag, apply a coupon and proceed to the demo checkout.',
  });

  const { cart, clearCart, addToCart, totals } = useStore();

  const upsells = PRODUCTS.filter(
    (product) =>
      ['fresh-mint-lemonade', 'chocolate-fudge-cake', 'sweet-potato-fries', 'gelato-trio'].includes(product.slug) &&
      !cart.some((item) => item.productId === product.id)
  ).slice(0, 4);

  if (cart.length === 0) {
    return (
      <div className="container-x py-16 sm:py-24">
        <EmptyState
          icon={<ShoppingBag className="h-9 w-9" />}
          title="Your bag is empty"
          description="Explore the menu and add a few favorites — they will show up here."
          action={{ label: 'Explore the menu', to: '/menu' }}
          secondary={{ label: 'See special offers', to: '/offers' }}
        />
      </div>
    );
  }

  return (
    <div className="container-x py-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-black text-charcoal sm:text-5xl">Your bag</h1>
          <p className="mt-2 text-sm text-charcoal/65">
            {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'} · Review, adjust and check out.
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-charcoal/55 transition hover:text-cravely"
        >
          <Trash2 className="h-4 w-4" /> Clear bag
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-8">
          <ul className="space-y-3">
            <AnimatePresence initial={false}>
              {cart.map((item, index) => (
                <CartItemRow key={item.key} item={item} index={index} />
              ))}
            </AnimatePresence>
          </ul>

          <div className="mt-6">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 text-sm font-bold text-charcoal/70 transition hover:text-cravely"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Continue shopping
            </Link>
          </div>

          {upsells.length > 0 && (
            <section className="mt-10">
              <h2 className="font-display text-xl font-extrabold text-charcoal">Add a little extra</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {upsells.map((product) => (
                  <div key={product.id} className="rounded-2xl bg-white p-2.5 shadow-card">
                    <Link to={`/dish/${product.slug}`} className="block aspect-[4/3] overflow-hidden rounded-xl">
                      <FoodImage src={product.image} alt={product.name} width={320} className="h-full w-full object-cover" />
                    </Link>
                    <p className="mt-2 truncate font-display text-sm font-bold text-charcoal">{product.name}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="font-display text-sm font-extrabold">{currency(product.price)}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(product, 1)}
                        className="rounded-full bg-charcoal px-3 py-1 text-xs font-bold text-white transition hover:bg-cravely"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="lg:col-span-5 xl:col-span-4">
          <div className="lg:sticky lg:top-28">
            <OrderSummary
              action={
                <Button to="/checkout" variant="primary" size="lg" className="w-full">
                  Proceed to checkout <ArrowRight className="h-4 w-4" />
                </Button>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
