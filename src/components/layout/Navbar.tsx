import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { MegaMenu } from './MegaMenu';
import { useStore } from '../../context/StoreContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Categories', to: '/menu', mega: true },
  { label: 'Special Offers', to: '/offers' },
  { label: 'Our Story', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { cartCount, wishlist, setCartOpen, setSearchOpen, setMobileMenuOpen } = useStore();
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search, setMobileMenuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMegaOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const iconButton =
    'relative grid h-10 w-10 place-items-center rounded-full text-charcoal transition hover:bg-beige';

  return (
    <header
      className="sticky top-0 z-40"
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-charcoal/8 bg-cream/90 shadow-[0_8px_30px_-18px_rgba(37,35,33,0.35)] backdrop-blur-md'
            : 'border-transparent bg-cream'
        }`}
      >
        <nav className="container-x flex h-16 items-center justify-between gap-3 lg:h-20" aria-label="Main navigation">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className={`${iconButton} lg:hidden`}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Logo />
          </div>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) =>
              item.mega ? (
                <li key={item.label} onMouseEnter={() => setMegaOpen(true)}>
                  <button
                    type="button"
                    onClick={() => setMegaOpen((open) => !open)}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold transition xl:px-4 ${
                      megaOpen ? 'bg-charcoal text-white' : 'text-charcoal hover:bg-beige'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </li>
              ) : (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `inline-flex items-center rounded-full px-3 py-2 text-sm font-semibold transition xl:px-4 ${
                        isActive ? 'bg-cravely-soft text-cravely-dark' : 'text-charcoal hover:bg-beige'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-10 w-44 items-center gap-2 rounded-full bg-white px-3.5 text-sm text-charcoal/50 shadow-sm ring-1 ring-charcoal/8 transition hover:ring-cravely xl:flex"
              aria-label="Search dishes"
            >
              <Search className="h-4 w-4" />
              <span className="flex-1 text-left">Search dishes…</span>
              <kbd className="rounded-md bg-beige px-1.5 py-0.5 text-[10px] font-bold text-charcoal/55">⌘K</kbd>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className={`${iconButton} xl:hidden`}
              aria-label="Search dishes"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link to="/account" className={`${iconButton} hidden sm:grid`} aria-label="Account">
              <User className="h-5 w-5" />
            </Link>

            <Link to="/wishlist" className={`${iconButton} hidden sm:grid`} aria-label={`Wishlist with ${wishlist.length} items`}>
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-basil px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative ml-1 inline-flex h-10 items-center gap-2 rounded-full bg-charcoal pr-3 pl-3 text-white transition hover:bg-cravely sm:pr-4"
              aria-label={`Shopping bag with ${cartCount} items`}
            >
              <ShoppingBag className="h-5 w-5" />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                className="grid h-5 min-w-5 place-items-center rounded-full bg-cravely px-1.5 text-[11px] font-bold text-white"
              >
                {cartCount}
              </motion.span>
            </button>
          </div>
        </nav>
      </div>

      <MegaMenu open={megaOpen} onClose={() => setMegaOpen(false)} />
    </header>
  );
}
