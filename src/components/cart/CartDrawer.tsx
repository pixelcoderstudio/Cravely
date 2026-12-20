import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Bike, ShoppingBag, Store, Truck, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useLockBody } from '../../hooks/useLockBody';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { CartItemRow } from './CartItemRow';
import { CouponBox } from './CouponBox';
import { Button } from '../ui/Button';
import { DELIVERY_LABELS } from '../../utils/pricing';
import { money } from '../../utils/format';

/** Slide-over shopping bag with live totals, coupon and free-delivery progress. */
export function CartDrawer() {
  const { cart, totals, deliveryMethod, setDeliveryMethod, isCartOpen, setCartOpen } = useStore();
  const isPickup = deliveryMethod === 'pickup';
  const navigate = useNavigate();
  const drawerRef = useFocusTrap<HTMLElement>(isCartOpen);
  useLockBody(isCartOpen);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setCartOpen]);

  const go = (path: string) => {
    setCartOpen(false);
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-charcoal/55 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            ref={drawerRef}
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-md flex-col bg-cream shadow-float"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            tabIndex={-1}
          >
            <div className="flex items-center justify-between border-b border-charcoal/8 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cravely text-white">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-extrabold text-charcoal">Your bag</h2>
                  <p className="text-xs text-charcoal/55">
                    {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-beige text-charcoal transition hover:bg-charcoal hover:text-white"
                aria-label="Close bag"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {cart.length > 0 && (
              <>
                <div className="border-b border-charcoal/8 bg-white px-5 py-3">
                  <div className="grid grid-cols-2 gap-1 rounded-full bg-beige p-1" role="group" aria-label="Order type">
                    {[
                      { id: 'delivery' as const, label: 'Delivery', icon: Bike },
                      { id: 'pickup' as const, label: 'Pickup', icon: Store },
                    ].map((option) => {
                      const Icon = option.icon;
                      const active = option.id === 'pickup' ? isPickup : !isPickup;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setDeliveryMethod(option.id === 'pickup' ? 'pickup' : 'standard')}
                          className={`inline-flex h-9 items-center justify-center gap-2 rounded-full text-xs font-bold transition ${
                            active ? 'bg-charcoal text-white shadow-sm' : 'text-charcoal/60 hover:text-charcoal'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-b border-charcoal/8 bg-beige/60 px-5 py-3">
                  <p className="flex items-center gap-2 text-xs font-semibold text-charcoal">
                    <Truck className="h-4 w-4 text-cravely" />
                    {isPickup ? (
                      <span className="text-basil">Pickup is always free · ready in 10–15 min</span>
                    ) : totals.freeDeliveryRemaining > 0 ? (
                      <span>
                        Add <strong>{money(totals.freeDeliveryRemaining)}</strong> more for free standard delivery
                      </span>
                    ) : (
                      <span className="text-basil">You unlocked free standard delivery!</span>
                    )}
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                    <motion.div
                      className={`h-full rounded-full ${isPickup ? 'bg-basil' : 'bg-cravely'}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${isPickup ? 100 : totals.freeDeliveryProgress}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="relative mb-5">
                    <span className="absolute -inset-3 rounded-full bg-cravely-soft/70" />
                    <span className="relative grid h-18 w-18 place-items-center rounded-full bg-cravely text-white">
                      <ShoppingBag className="h-8 w-8" />
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-charcoal">Your bag is empty</h3>
                  <p className="mt-1.5 max-w-xs text-sm text-charcoal/60">
                    Add a burger, a pizza or something sweet — we will keep it warm for you.
                  </p>
                  <Button variant="primary" size="md" className="mt-6" onClick={() => go('/menu')}>
                    Explore the menu
                  </Button>
                </div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {cart.map((item, index) => (
                      <CartItemRow key={item.key} item={item} index={index} />
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-charcoal/8 bg-white px-5 py-4">
                <CouponBox />

                <dl className="mt-4 space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-charcoal/65">Subtotal</dt>
                    <dd className="font-semibold">{money(totals.subtotal)}</dd>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-basil">
                      <dt>Discount</dt>
                      <dd className="font-semibold">−{money(totals.discount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-charcoal/65">{DELIVERY_LABELS[deliveryMethod].name}</dt>
                    <dd className="font-semibold">
                      {totals.deliveryFee === 0 ? <span className="text-basil">Free</span> : money(totals.deliveryFee)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-charcoal/65">Tax (demo)</dt>
                    <dd className="font-semibold">{money(totals.tax)}</dd>
                  </div>
                  <div className="flex items-center justify-between border-t border-charcoal/8 pt-2">
                    <dt className="font-display text-base font-extrabold">Total</dt>
                    <dd className="font-display text-xl font-extrabold">{money(totals.total)}</dd>
                  </div>
                </dl>

                <div className="mt-4 grid gap-2">
                  <Button variant="primary" size="lg" onClick={() => go('/checkout')}>
                    Proceed to checkout <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => go('/cart')}>
                    View full bag
                  </Button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
