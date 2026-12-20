import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Heart,
  MapPin,
  Package,
  Plus,
  RotateCcw,
  Settings,
  Trash2,
  User,
} from 'lucide-react';
import type { Address, DeliveryMethod, DietaryTag } from '../types';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { FoodGrid } from '../components/food/FoodGrid';
import { EmptyState } from '../components/ui/EmptyState';
import { FoodImage } from '../components/ui/FoodImage';
import { Button } from '../components/ui/Button';
import { ORDER_STAGES } from '../components/orders/ProgressIndicator';
import { DIETARY_TAGS } from '../components/menu/MenuFilter';
import { useSEO } from '../hooks/useSEO';
import { formatDate, isValidEmail, money } from '../utils/format';

type Tab = 'profile' | 'orders' | 'favorites' | 'addresses' | 'preferences';

const TABS = [
  { id: 'profile' as Tab, label: 'Profile', icon: User },
  { id: 'orders' as Tab, label: 'Orders', icon: Package },
  { id: 'favorites' as Tab, label: 'Favorites', icon: Heart },
  { id: 'addresses' as Tab, label: 'Addresses', icon: MapPin },
  { id: 'preferences' as Tab, label: 'Preferences', icon: Settings },
];

const inputClass =
  'mt-1.5 h-12 w-full rounded-2xl bg-cream px-4 text-sm font-medium text-charcoal placeholder:text-charcoal/35 ring-1 ring-charcoal/10 transition focus:ring-2 focus:ring-cravely focus:outline-none';

export default function Account() {
  useSEO({
    title: 'My Account',
    description: 'Your CRAVELY demo account — profile, order history, favorites, addresses and preferences.',
  });

  const { profile, orders, wishlist, updateProfile, setDeliveryMethod, resetDemoData, toast } = useStore();
  const [tab, setTab] = useState<Tab>('profile');

  const [details, setDetails] = useState({ name: profile.name, email: profile.email, phone: profile.phone });
  const [error, setError] = useState('');
  const [newAddress, setNewAddress] = useState<Omit<Address, 'id'>>({
    label: '',
    country: 'United States',
    city: '',
    address: '',
    instructions: '',
  });
  const [confirmReset, setConfirmReset] = useState(false);

  const favorites = PRODUCTS.filter((product) => wishlist.includes(product.id));
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const saveProfile = (event: FormEvent) => {
    event.preventDefault();
    if (details.name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!isValidEmail(details.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    updateProfile({ name: details.name.trim(), email: details.email.trim(), phone: details.phone.trim() });
    toast('Profile saved in this browser');
  };

  const addAddress = (event: FormEvent) => {
    event.preventDefault();
    if (!newAddress.label.trim() || !newAddress.city.trim() || !newAddress.address.trim()) {
      toast('Please add a label, city and street address.', 'error');
      return;
    }
    const address: Address = { ...newAddress, id: `addr-${Date.now()}` };
    updateProfile({ addresses: [...profile.addresses, address] });
    setNewAddress({ label: '', country: 'United States', city: '', address: '', instructions: '' });
    toast('Address saved');
  };

  const removeAddress = (id: string) => {
    updateProfile({ addresses: profile.addresses.filter((item) => item.id !== id) });
    toast('Address removed', 'info');
  };

  const togglePreferenceDiet = (tag: DietaryTag) => {
    const current = profile.preferences.dietary;
    updateProfile({
      preferences: {
        ...profile.preferences,
        dietary: current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
      },
    });
  };

  return (
    <div className="container-x py-8 sm:py-12">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-4 rounded-[2rem] bg-charcoal p-6 text-white sm:p-8">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-cravely font-display text-xl font-black">
          {initials || 'CR'}
        </span>
        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-butter uppercase">
            Demo account · no real authentication
          </span>
          <h1 className="mt-2 truncate font-display text-2xl font-black sm:text-4xl">{profile.name}</h1>
          <p className="truncate text-sm text-white/65">{profile.email}</p>
        </div>
        <div className="flex gap-6">
          <div className="text-center">
            <p className="font-display text-2xl font-black text-butter">{orders.length}</p>
            <p className="text-xs text-white/60">Orders</p>
          </div>
          <div className="text-center">
            <p className="font-display text-2xl font-black text-butter">{favorites.length}</p>
            <p className="text-xs text-white/60">Favorites</p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Tabs */}
        <nav className="lg:col-span-3" aria-label="Account sections">
          <div className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col">
            {TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                    active
                      ? 'bg-cravely text-white shadow-[0_12px_26px_-16px_rgba(243,107,63,0.95)]'
                      : 'bg-white text-charcoal shadow-card hover:bg-beige'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="lg:col-span-9">
          {tab === 'profile' && (
            <form onSubmit={saveProfile} className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-charcoal">Customer profile</h2>
              <p className="mt-1 text-sm text-charcoal/60">
                These details prefill the checkout. Everything is stored in your browser only.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">Full name</label>
                  <input
                    value={details.name}
                    onChange={(event) => setDetails({ ...details, name: event.target.value })}
                    className={inputClass}
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">Email</label>
                  <input
                    type="email"
                    value={details.email}
                    onChange={(event) => setDetails({ ...details, email: event.target.value })}
                    className={inputClass}
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">Phone</label>
                  <input
                    type="tel"
                    value={details.phone}
                    onChange={(event) => setDetails({ ...details, phone: event.target.value })}
                    className={inputClass}
                    autoComplete="tel"
                  />
                </div>
              </div>
              {error && <p className="mt-3 text-xs font-semibold text-cravely-dark">{error}</p>}
              <div className="mt-6">
                <Button type="submit" variant="primary" size="md">
                  Save profile
                </Button>
              </div>
            </form>
          )}

          {tab === 'orders' && (
            <div>
              <h2 className="font-display text-2xl font-extrabold text-charcoal">Demo order history</h2>
              <p className="mt-1 text-sm text-charcoal/60">Orders you place in this browser appear here.</p>
              {orders.length === 0 ? (
                <div className="mt-6">
                  <EmptyState
                    icon={<Package className="h-9 w-9" />}
                    title="No orders yet"
                    description="Place a demo order and it will show up here with live tracking."
                    action={{ label: 'Explore the menu', to: '/menu' }}
                  />
                </div>
              ) : (
                <ul className="mt-6 space-y-4">
                  {orders.map((order) => (
                    <li key={order.ref} className="rounded-3xl bg-white p-5 shadow-card">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-display text-lg font-extrabold text-charcoal">{order.ref}</p>
                          <p className="text-xs text-charcoal/55">
                            {formatDate(order.createdAt)} · {order.totals.itemCount} items · {money(order.totals.total)}
                          </p>
                        </div>
                        <span className="rounded-full bg-cravely-soft px-3 py-1 text-xs font-bold text-cravely-dark">
                          {ORDER_STAGES[order.stage].title}
                        </span>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex -space-x-2">
                          {order.items.slice(0, 5).map((item) => (
                            <span key={item.key} className="h-11 w-11 overflow-hidden rounded-full ring-2 ring-white">
                              <FoodImage src={item.image} alt={item.name} width={140} className="h-full w-full object-cover" />
                            </span>
                          ))}
                        </div>
                        <Link
                          to={`/track/${order.ref}`}
                          className="group inline-flex items-center gap-1.5 text-sm font-bold text-cravely"
                        >
                          Track order
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {tab === 'favorites' && (
            <div>
              <h2 className="font-display text-2xl font-extrabold text-charcoal">Favorite meals</h2>
              <p className="mt-1 text-sm text-charcoal/60">Dishes you saved with the heart button.</p>
              <div className="mt-6">
                {favorites.length === 0 ? (
                  <EmptyState
                    icon={<Heart className="h-9 w-9" />}
                    title="No favorites yet"
                    description="Tap the heart on any dish to save it here."
                    action={{ label: 'Explore the menu', to: '/menu' }}
                  />
                ) : (
                  <FoodGrid products={favorites} compact />
                )}
              </div>
            </div>
          )}

          {tab === 'addresses' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-charcoal">Saved addresses</h2>
                <p className="mt-1 text-sm text-charcoal/60">Used to prefill delivery details at checkout.</p>
                <ul className="mt-5 space-y-3">
                  {profile.addresses.map((address) => (
                    <li key={address.id} className="flex items-start justify-between gap-3 rounded-3xl bg-white p-5 shadow-card">
                      <div>
                        <p className="font-display text-base font-extrabold text-charcoal">{address.label}</p>
                        <p className="mt-1 text-sm text-charcoal/70">
                          {address.address}, {address.city}, {address.country}
                        </p>
                        {address.instructions && (
                          <p className="mt-1 text-xs text-charcoal/50">“{address.instructions}”</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAddress(address.id)}
                        className="rounded-full p-2 text-charcoal/35 transition hover:bg-cravely-soft hover:text-cravely"
                        aria-label={`Remove ${address.label} address`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                  {profile.addresses.length === 0 && (
                    <li className="rounded-3xl bg-white p-6 text-sm text-charcoal/60 shadow-card">
                      No saved addresses yet. Add one below.
                    </li>
                  )}
                </ul>
              </div>

              <form onSubmit={addAddress} className="rounded-3xl bg-white p-6 shadow-card">
                <h3 className="font-display text-lg font-extrabold text-charcoal">Add an address</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">Label</label>
                    <input
                      value={newAddress.label}
                      onChange={(event) => setNewAddress({ ...newAddress, label: event.target.value })}
                      placeholder="Home, Office…"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">Country</label>
                    <input
                      value={newAddress.country}
                      onChange={(event) => setNewAddress({ ...newAddress, country: event.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">City</label>
                    <input
                      value={newAddress.city}
                      onChange={(event) => setNewAddress({ ...newAddress, city: event.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">Street address</label>
                    <input
                      value={newAddress.address}
                      onChange={(event) => setNewAddress({ ...newAddress, address: event.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">Instructions</label>
                    <input
                      value={newAddress.instructions}
                      onChange={(event) => setNewAddress({ ...newAddress, instructions: event.target.value })}
                      placeholder="Ring the bell, leave at the door…"
                      className={inputClass}
                    />
                  </div>
                </div>
                <Button type="submit" variant="primary" size="md" className="mt-5">
                  <Plus className="h-4 w-4" /> Save address
                </Button>
              </form>
            </div>
          )}

          {tab === 'preferences' && (
            <div className="space-y-6">
              <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
                <h2 className="font-display text-2xl font-extrabold text-charcoal">Account preferences</h2>
                <p className="mt-1 text-sm text-charcoal/60">Saved instantly in this browser.</p>

                <div className="mt-6 space-y-4">
                  {[
                    { key: 'spicy' as const, label: 'I like spicy food', note: 'Highlights hot dishes first' },
                    { key: 'newsletter' as const, label: 'Newsletter', note: 'New dishes and offers' },
                    { key: 'utensils' as const, label: 'Include utensils', note: 'Add cutlery to every order' },
                  ].map((item) => {
                    const checked = profile.preferences[item.key];
                    return (
                      <label key={item.key} className="flex items-center justify-between gap-3 rounded-2xl bg-cream p-4">
                        <span>
                          <span className="block text-sm font-bold text-charcoal">{item.label}</span>
                          <span className="block text-xs text-charcoal/55">{item.note}</span>
                        </span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={checked}
                          onClick={() =>
                            updateProfile({
                              preferences: { ...profile.preferences, [item.key]: !checked },
                            })
                          }
                          className={`relative h-7 w-12 shrink-0 rounded-full transition ${checked ? 'bg-cravely' : 'bg-beige'}`}
                        >
                          <span
                            className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                              checked ? 'left-6' : 'left-1'
                            }`}
                          />
                        </button>
                      </label>
                    );
                  })}

                  <div className="rounded-2xl bg-cream p-4">
                    <p className="text-sm font-bold text-charcoal">Dietary preferences</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {DIETARY_TAGS.map((tag) => {
                        const active = profile.preferences.dietary.includes(tag.id);
                        return (
                          <button
                            key={tag.id}
                            type="button"
                            onClick={() => togglePreferenceDiet(tag.id)}
                            aria-pressed={active}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                              active ? 'bg-basil text-white' : 'bg-white text-charcoal/70 hover:bg-charcoal hover:text-white'
                            }`}
                          >
                            {tag.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-cream p-4">
                    <label htmlFor="default-method" className="block text-sm font-bold text-charcoal">
                      Default delivery method
                    </label>
                    <select
                      id="default-method"
                      value={profile.preferences.defaultMethod}
                      onChange={(event) => setDeliveryMethod(event.target.value as DeliveryMethod)}
                      className={inputClass}
                    >
                      <option value="standard">Standard delivery</option>
                      <option value="express">Express delivery</option>
                      <option value="pickup">Pickup</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
                <h3 className="font-display text-lg font-extrabold text-charcoal">Reset demo data</h3>
                <p className="mt-1 text-sm text-charcoal/60">
                  Clears your bag, wishlist, demo orders and profile from this browser and restores the sample data.
                </p>
                {confirmReset ? (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Button
                      variant="primary"
                      size="md"
                      onClick={() => {
                        resetDemoData();
                        setConfirmReset(false);
                        setDetails({ name: 'Alex Rivera', email: 'alex.rivera@example.com', phone: '+1 555 014 2290' });
                      }}
                    >
                      Yes, reset everything
                    </Button>
                    <Button variant="ghost" size="md" onClick={() => setConfirmReset(false)}>
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <Button variant="outline" size="md" className="mt-4" onClick={() => setConfirmReset(true)}>
                    <RotateCcw className="h-4 w-4" /> Reset demo data
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
