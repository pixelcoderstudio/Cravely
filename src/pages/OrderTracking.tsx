import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Package, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderTracker } from '../components/orders/OrderTracker';
import { ORDER_STAGES } from '../components/orders/ProgressIndicator';
import { EmptyState } from '../components/ui/EmptyState';
import { useSEO } from '../hooks/useSEO';
import { formatDate, money } from '../utils/format';

export default function OrderTracking() {
  useSEO({
    title: 'Order Tracking',
    description: 'Track a CRAVELY demo order through five stages with the interactive order tracker.',
  });

  const { ref } = useParams();
  const { orders, toast } = useStore();
  const navigate = useNavigate();
  const [lookup, setLookup] = useState('');

  const order = ref
    ? orders.find((item) => item.ref.toLowerCase() === ref.toLowerCase())
    : orders[0];

  const submitLookup = (event: FormEvent) => {
    event.preventDefault();
    const value = lookup.trim().toUpperCase();
    if (!value) return;
    const found = orders.find((item) => item.ref.toUpperCase() === value);
    if (!found) {
      toast('No demo order with that reference.', 'error');
      return;
    }
    navigate(`/track/${found.ref}`);
  };

  if (!order) {
    return (
      <div className="container-x py-16 sm:py-24">
        <EmptyState
          icon={<Package className="h-9 w-9" />}
          title="No order to track yet"
          description="Place a demo order and it will appear here with live stage-by-stage tracking."
          action={{ label: 'Explore the menu', to: '/menu' }}
        />
      </div>
    );
  }

  return (
    <div className="container-x py-8 sm:py-12">
      <OrderTracker key={order.ref} order={order} />

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl bg-white p-6 shadow-card lg:col-span-7">
          <h2 className="font-display text-lg font-extrabold text-charcoal">Your demo orders</h2>
          <ul className="mt-4 space-y-2">
            {orders.map((item) => {
              const active = item.ref === order.ref;
              return (
                <li key={item.ref}>
                  <Link
                    to={`/track/${item.ref}`}
                    className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition ${
                      active ? 'bg-cravely text-white' : 'bg-cream hover:bg-beige'
                    }`}
                  >
                    <span>
                      <span className="block font-display text-sm font-extrabold">{item.ref}</span>
                      <span className={`block text-xs ${active ? 'text-white/80' : 'text-charcoal/55'}`}>
                        {formatDate(item.createdAt)} · {item.totals.itemCount} items · {money(item.totals.total)}
                      </span>
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                        active ? 'bg-white/20 text-white' : 'bg-white text-charcoal/70'
                      }`}
                    >
                      {ORDER_STAGES[item.stage].title}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-card lg:col-span-5">
          <h2 className="font-display text-lg font-extrabold text-charcoal">Find an order</h2>
          <p className="mt-1 text-sm text-charcoal/60">
            Enter a demo order reference to jump straight to its tracking page.
          </p>
          <form onSubmit={submitLookup} className="mt-4 flex gap-2">
            <label htmlFor="order-lookup" className="sr-only">
              Order reference
            </label>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
              <input
                id="order-lookup"
                value={lookup}
                onChange={(event) => setLookup(event.target.value)}
                placeholder="CRV-DEMO01"
                className="h-11 w-full rounded-full bg-cream pr-4 pl-10 text-sm font-semibold text-charcoal uppercase placeholder:normal-case placeholder:font-normal placeholder:text-charcoal/40 focus:ring-2 focus:ring-cravely focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-11 rounded-full bg-charcoal px-5 text-sm font-bold text-white transition hover:bg-cravely"
            >
              Find
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
