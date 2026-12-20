import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { FoodGrid } from '../components/food/FoodGrid';
import { EmptyState } from '../components/ui/EmptyState';
import { useSEO } from '../hooks/useSEO';

export default function Wishlist() {
  useSEO({
    title: 'Wishlist',
    description: 'Your saved CRAVELY dishes. Add them to your bag whenever you are ready.',
  });

  const { wishlist } = useStore();
  const saved = PRODUCTS.filter((product) => wishlist.includes(product.id));

  return (
    <div className="container-x py-8 sm:py-12">
      <div className="mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-cravely-soft px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-cravely-dark uppercase">
          <Heart className="h-3.5 w-3.5" /> Saved
        </span>
        <h1 className="mt-3 font-display text-3xl font-black text-charcoal sm:text-5xl">Your wishlist</h1>
        <p className="mt-2 text-sm text-charcoal/65">
          {saved.length > 0
            ? `${saved.length} ${saved.length === 1 ? 'dish' : 'dishes'} saved in this browser.`
            : 'Tap the heart on any dish to save it here.'}
        </p>
      </div>

      {saved.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-9 w-9" />}
          title="Nothing saved yet"
          description="Tap the heart on any dish to keep it here for later. Your wishlist is stored in this browser."
          action={{ label: 'Explore the menu', to: '/menu' }}
        />
      ) : (
        <FoodGrid products={saved} />
      )}
    </div>
  );
}
