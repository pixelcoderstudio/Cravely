import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { AnnouncementBar } from './AnnouncementBar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MobileDrawer } from './MobileDrawer';
import { LocationModal } from './LocationModal';
import { CartDrawer } from '../cart/CartDrawer';
import { SearchOverlay } from '../search/SearchOverlay';
import { QuickViewModal } from '../food/QuickViewModal';
import { CustomizeModal } from '../food/CustomizeModal';
import { ToastNotification } from '../ui/ToastNotification';
import { ScrollToTop } from '../ui/ScrollToTop';
import { useStore } from '../../context/StoreContext';
import { money } from '../../utils/format';

/** Floating "Your order" bar — full width on phones, a pill on larger screens. */
function OrderBar() {
  const { cartCount, totals, setCartOpen } = useStore();
  const { pathname } = useLocation();

  if (cartCount === 0 || pathname === '/cart' || pathname === '/checkout') return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-30 sm:inset-x-auto sm:bottom-6 sm:left-1/2 sm:w-auto sm:-translate-x-1/2">
      <button
        type="button"
        onClick={() => setCartOpen(true)}
        aria-label={`View your order: ${cartCount} ${cartCount === 1 ? 'item' : 'items'}, total ${money(totals.total)}`}
        className="flex w-full items-center justify-between gap-4 rounded-full bg-charcoal px-5 py-3.5 text-white shadow-float transition hover:bg-charcoal/95 sm:w-auto sm:px-6"
      >
        <span className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-cravely">
            <ShoppingBag className="h-4 w-4" />
          </span>
          <span className="text-left">
            <span className="block text-sm leading-tight font-bold">
              Your order · {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
            <span className="hidden text-[11px] text-white/60 sm:block">
              {totals.freeDeliveryRemaining > 0
                ? `${money(totals.freeDeliveryRemaining)} away from free delivery`
                : 'Free delivery unlocked'}
            </span>
          </span>
        </span>
        <span className="flex items-center gap-2 font-display text-base font-extrabold">
          {money(totals.total)}
          <ArrowRight className="h-4 w-4 text-butter" />
        </span>
      </button>
    </div>
  );
}

export function Layout() {
  const location = useLocation();
  const { setSearchOpen } = useStore();

  // ⌘K / Ctrl+K opens search from anywhere.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar />

      <main id="main-content" className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      <Footer />

      <CartDrawer />
      <SearchOverlay />
      <MobileDrawer />
      <LocationModal />
      <QuickViewModal />
      <CustomizeModal />
      <ToastNotification />
      <OrderBar />
    </div>
  );
}
