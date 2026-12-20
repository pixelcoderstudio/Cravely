import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { SOCIAL_ICONS } from '../ui/SocialIcons';
import { CATEGORIES } from '../../data/categories';
import { BRAND } from '../../data/brand';
import { useStore } from '../../context/StoreContext';

export function Footer() {
  const { toast } = useStore();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-charcoal text-white">
      <div className="container-x relative z-10 pt-16 pb-8 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Cravings made delicious. Fresh flavors, generous portions and an ordering experience
              designed to make every meal the best part of your day.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {BRAND.socials.map((social, index) => {
                const Icon = SOCIAL_ICONS[index % SOCIAL_ICONS.length];
                return (
                  <button
                    key={social.name}
                    type="button"
                    onClick={() =>
                      toast(`${social.name} ${social.handle} — demo link. Connect your own profile.`, 'info')
                    }
                    aria-label={`${social.name} — demo link`}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/8 text-white/80 transition hover:-translate-y-0.5 hover:bg-cravely hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
            <p className="mt-6 text-xs text-white/40">
              {BRAND.contact.address} · {BRAND.contact.phone}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-display text-sm font-bold tracking-[0.14em] text-butter uppercase">
                Menu
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/menu" className="text-white/70 transition hover:text-white">
                    Full menu
                  </Link>
                </li>
                {CATEGORIES.slice(0, 6).map((category) => (
                  <li key={category.id}>
                    <Link
                      to={`/menu?category=${category.id}`}
                      className="text-white/70 transition hover:text-white"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold tracking-[0.14em] text-butter uppercase">
                Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CATEGORIES.slice(6).map((category) => (
                  <li key={category.id}>
                    <Link
                      to={`/menu?category=${category.id}`}
                      className="text-white/70 transition hover:text-white"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/menu?new=1" className="text-white/70 transition hover:text-white">
                    New arrivals
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-display text-sm font-bold tracking-[0.14em] text-butter uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: 'Special Offers', to: '/offers' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Food Journal', to: '/journal' },
                  { label: 'Order Tracking', to: '/track' },
                  { label: 'Contact', to: '/contact' },
                  { label: 'FAQ', to: '/faq' },
                  { label: 'Delivery Information', to: '/delivery-info' },
                  { label: 'Refund Policy', to: '/refund-policy' },
                  { label: 'Allergen Information', to: '/allergen-info' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-white/70 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} CRAVELY. Frontend demo template — no real orders or payments.{' '}
            <span className="text-white/65">Designed by PixelCoderStudio at Megamart.</span>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/delivery-info" className="transition hover:text-white">
              Delivery
            </Link>
            <Link to="/refund-policy" className="transition hover:text-white">
              Refunds
            </Link>
            <Link to="/allergen-info" className="transition hover:text-white">
              Allergens
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 text-butter transition hover:text-white"
            >
              Back to top <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none -mt-4 text-center font-display text-[19vw] leading-[0.8] font-black tracking-tight text-white/[0.035] select-none"
      >
        CRAVELY
      </p>
    </footer>
  );
}
