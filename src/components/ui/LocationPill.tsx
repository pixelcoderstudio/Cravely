import { ChevronDown, MapPin } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

/** Shows the current delivery area and opens the location dialog. */
export function LocationPill({ className = '' }: { className?: string }) {
  const { location, setLocationOpen } = useStore();

  return (
    <button
      type="button"
      onClick={() => setLocationOpen(true)}
      aria-label={`Delivering to ${location.city}. Change delivery location`}
      className={`inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-charcoal shadow-card transition hover:bg-cravely hover:text-white ${className}`}
    >
      <MapPin className="h-3.5 w-3.5 text-cravely" />
      <span>
        {location.city}
        {location.postcode ? ` ${location.postcode}` : ''}
      </span>
      <span className="opacity-40">·</span>
      <span className="text-cravely">25 min</span>
      <ChevronDown className="h-3.5 w-3.5 opacity-50" />
    </button>
  );
}
