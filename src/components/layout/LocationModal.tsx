import { useEffect, useState, type FormEvent } from 'react';
import { LocateFixed, MapPin, X } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useStore } from '../../context/StoreContext';

const inputClass =
  'mt-1.5 h-12 w-full rounded-2xl bg-cream px-4 text-sm font-medium text-charcoal placeholder:text-charcoal/35 ring-1 ring-charcoal/10 transition focus:ring-2 focus:ring-cravely focus:outline-none';

/** Delivery location dialog — stored in the browser (demo). */
export function LocationModal() {
  const { isLocationOpen, setLocationOpen, location, setLocation, toast } = useStore();
  const [city, setCity] = useState(location.city);
  const [postcode, setPostcode] = useState(location.postcode);
  const [error, setError] = useState('');

  useEffect(() => {
    setCity(location.city);
    setPostcode(location.postcode);
    setError('');
  }, [location, isLocationOpen]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (city.trim().length < 2) {
      setError('Please enter a city.');
      return;
    }
    setLocation({ city: city.trim(), postcode: postcode.trim() });
    setLocationOpen(false);
  };

  const detect = () => {
    setCity('Portland');
    setPostcode('97204');
    setError('');
    toast('Location detected (demo): Portland, 97204', 'info');
  };

  return (
    <Modal
      open={isLocationOpen}
      onClose={() => setLocationOpen(false)}
      maxWidth="max-w-md"
      label="Delivery location"
    >
      <form onSubmit={submit} className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cravely-soft text-cravely-dark">
              <MapPin className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-charcoal">
              Where should we deliver?
            </h2>
            <p className="mt-1 text-sm text-charcoal/60">
              Your location sets the estimated delivery time across the site.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLocationOpen(false)}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-beige text-charcoal transition hover:bg-charcoal hover:text-white"
            aria-label="Close location dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={detect}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-beige px-4 py-2 text-xs font-bold text-charcoal transition hover:bg-cravely hover:text-white"
        >
          <LocateFixed className="h-3.5 w-3.5" /> Use my current location
        </button>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="location-city" className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">
              City
            </label>
            <input
              id="location-city"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Portland"
              autoComplete="address-level2"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="location-postcode" className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">
              Postcode / ZIP
            </label>
            <input
              id="location-postcode"
              value={postcode}
              onChange={(event) => setPostcode(event.target.value)}
              placeholder="97204"
              autoComplete="postal-code"
              className={inputClass}
            />
          </div>
        </div>
        {error && <p className="mt-2 text-xs font-semibold text-cravely-dark">{error}</p>}

        <Button type="submit" variant="primary" size="lg" className="mt-6 w-full">
          Save location
        </Button>
        <p className="mt-3 text-center text-[11px] text-charcoal/45">
          Demo only — no real address lookup or geolocation.
        </p>
      </form>
    </Modal>
  );
}
