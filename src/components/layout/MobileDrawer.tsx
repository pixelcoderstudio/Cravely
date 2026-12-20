import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Heart, HelpCircle, MapPin, Package, User, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { CATEGORIES } from '../../data/categories';
import { FoodImage } from '../ui/FoodImage';
import { useStore } from '../../context/StoreContext';
import { BRAND } from '../../data/brand';
import { useFocusTrap } from '../../hooks/useFocusTrap';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Special Offers', to: '/offers' },
  { label: 'Our Story', to: '/about' },
  { label: 'Food Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
];

const SECONDARY_LINKS = [
  { label: 'Order tracking', to: '/track', icon: Package },
  { label: 'Wishlist', to: '/wishlist', icon: Heart },
  { label: 'My account', to: '/account', icon: User },
  { label: 'FAQ', to: '/faq', icon: HelpCircle },
];

export function MobileDrawer() {
  const { isMobileMenuOpen, setMobileMenuOpen } = useStore();
  const close = () => setMobileMenuOpen(false);
  const drawerRef = useFocusTrap<HTMLElement>(isMobileMenuOpen);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen, setMobileMenuOpen]);

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-charcoal/55 backdrop-blur-xs lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            ref={drawerRef}
            className="fixed inset-y-0 left-0 z-[61] flex w-[88%] max-w-sm flex-col overflow-y-auto bg-cream shadow-float lg:hidden"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
          >
            <div className="flex items-center justify-between border-b border-charcoal/8 px-5 py-4">
              <Logo />
              <button
                type="button"
                onClick={close}
                className="grid h-10 w-10 place-items-center rounded-full bg-beige text-charcoal"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 px-5 py-6">
              <nav className="space-y-1">
                {PRIMARY_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={close}
                    className="flex items-center justify-between rounded-2xl px-3 py-3 font-display text-xl font-bold text-charcoal transition hover:bg-white"
                  >
                    {link.label}
                    <ChevronRight className="h-5 w-5 text-charcoal/30" />
                  </Link>
                ))}
              </nav>

              <p className="mt-7 mb-3 px-3 text-xs font-bold tracking-[0.16em] text-charcoal/45 uppercase">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.id}
                    to={`/menu?category=${category.id}`}
                    onClick={close}
                    className="flex items-center gap-2.5 rounded-2xl bg-white p-2 shadow-sm"
                  >
                    <span className="h-10 w-10 shrink-0 overflow-hidden rounded-full">
                      <FoodImage src={category.image} alt={category.name} width={160} className="h-full w-full object-cover" />
                    </span>
                    <span className="truncate text-xs font-bold text-charcoal">{category.short}</span>
                  </Link>
                ))}
              </div>

              <p className="mt-7 mb-3 px-3 text-xs font-bold tracking-[0.16em] text-charcoal/45 uppercase">
                Your Cravely
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SECONDARY_LINKS.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={close}
                      className="flex items-center gap-2 rounded-2xl bg-beige/70 px-3 py-3 text-xs font-bold text-charcoal transition hover:bg-cravely hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-charcoal/8 bg-beige/50 px-5 py-4">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-charcoal/65">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cravely" />
                <span>
                  {BRAND.contact.address}
                  <span className="mt-1 block text-charcoal/45">{BRAND.contact.note}</span>
                </span>
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
