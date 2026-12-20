import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import type { Order } from '../../types';
import { ORDER_STAGES, ProgressIndicator } from './ProgressIndicator';
import { FoodImage } from '../ui/FoodImage';
import { useStore } from '../../context/StoreContext';
import { DELIVERY_LABELS } from '../../utils/pricing';
import { formatDate, formatTime, money } from '../../utils/format';

const STEP_MINUTES = 7;

export function OrderTracker({ order }: { order: Order }) {
  const { setOrderStage, toast } = useStore();
  const [auto, setAuto] = useState(false);

  const stage = order.stage;
  const current = ORDER_STAGES[stage];
  const delivered = stage >= ORDER_STAGES.length - 1;
  const remaining = Math.max(0, order.etaMinutes - stage * STEP_MINUTES);

  useEffect(() => {
    if (!auto || delivered) return undefined;
    const id = window.setInterval(() => {
      setOrderStage(order.ref, stage + 1);
    }, 2400);
    return () => window.clearInterval(id);
  }, [auto, delivered, order.ref, setOrderStage, stage]);

  useEffect(() => {
    if (delivered && auto) {
      setAuto(false);
      toast('Demo order delivered. Enjoy every bite!');
    }
  }, [auto, delivered, toast]);

  return (
    <div className="space-y-6">
      <div className="rounded-[2.5rem] bg-white p-6 shadow-card sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-cravely-soft px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-cravely-dark uppercase">
              Order tracking demo
            </span>
            <h1 className="mt-3 font-display text-2xl font-black text-charcoal sm:text-4xl">{order.ref}</h1>
            <p className="mt-1 text-sm text-charcoal/60">
              Placed {formatDate(order.createdAt)} at {formatTime(order.createdAt)}
            </p>
          </div>

          <div className="rounded-2xl bg-cream px-4 py-3 text-right">
            <p className="flex items-center justify-end gap-1.5 text-xs font-bold text-charcoal/50 uppercase">
              <Clock className="h-3.5 w-3.5 text-cravely" />
              {delivered ? 'Delivered' : 'Estimated'}
            </p>
            <p className="font-display text-xl font-extrabold text-charcoal">
              {delivered ? 'Enjoy!' : `~${remaining} min`}
            </p>
            <p className="text-[11px] text-charcoal/50">Sample data</p>
          </div>
        </div>

        <div className="mt-8">
          <ProgressIndicator stage={stage} />
        </div>

        <motion.div
          key={current.key}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-charcoal p-5 text-white"
        >
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-butter uppercase">Current status</p>
            <p className="mt-1 font-display text-xl font-extrabold">{current.title}</p>
            <p className="mt-0.5 text-sm text-white/70">{current.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOrderStage(order.ref, stage + 1)}
              disabled={delivered}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-cravely px-4 text-sm font-bold text-white transition hover:bg-cravely-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SkipForward className="h-4 w-4" /> Next stage
            </button>
            <button
              type="button"
              onClick={() => setAuto((value) => !value)}
              disabled={delivered}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {auto ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {auto ? 'Pause' : 'Auto-simulate'}
            </button>
            <button
              type="button"
              onClick={() => {
                setAuto(false);
                setOrderStage(order.ref, 0);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <RotateCcw className="h-4 w-4" /> Reset
            </button>
          </div>
        </motion.div>
        <p className="mt-3 text-center text-xs text-charcoal/45">
          Demo controls — no real restaurant, courier or GPS is connected.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl bg-white p-6 shadow-card lg:col-span-7">
          <h2 className="font-display text-lg font-extrabold text-charcoal">Ordered products</h2>
          <ul className="mt-4 divide-y divide-charcoal/8">
            {order.items.map((item) => (
              <li key={item.key} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl">
                  <FoodImage src={item.image} alt={item.name} width={180} className="h-full w-full object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-sm font-bold text-charcoal">
                    {item.quantity} × {item.name}
                  </span>
                  {item.selections.length > 0 && (
                    <span className="block truncate text-xs text-charcoal/55">
                      {item.selections.map((selection) => selection.label).join(' · ')}
                    </span>
                  )}
                  {item.includes && (
                    <span className="block truncate text-xs text-charcoal/55">{item.includes.join(' · ')}</span>
                  )}
                </span>
                <span className="font-display text-sm font-extrabold">{money(item.unitPrice * item.quantity)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl bg-white p-6 shadow-card">
            <h2 className="font-display text-lg font-extrabold text-charcoal">Delivery information</h2>
            <p className="mt-3 flex items-start gap-2 text-sm text-charcoal/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cravely" />
              <span>
                {order.customer.name}
                <span className="block text-charcoal/55">
                  {order.delivery.address}, {order.delivery.city}
                </span>
                <span className="block text-charcoal/55">{order.delivery.country}</span>
              </span>
            </p>
            {order.delivery.instructions && (
              <p className="mt-3 rounded-2xl bg-cream px-3 py-2 text-xs text-charcoal/65">
                “{order.delivery.instructions}”
              </p>
            )}
            <p className="mt-3 text-xs text-charcoal/55">
              {DELIVERY_LABELS[order.method].name} · {DELIVERY_LABELS[order.method].eta}
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-card">
            <h2 className="font-display text-lg font-extrabold text-charcoal">Order summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-charcoal/65">Subtotal</dt>
                <dd className="font-semibold">{money(order.totals.subtotal)}</dd>
              </div>
              {order.totals.discount > 0 && (
                <div className="flex justify-between text-basil">
                  <dt>Discount {order.couponCode ? `(${order.couponCode})` : ''}</dt>
                  <dd className="font-semibold">−{money(order.totals.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-charcoal/65">Delivery</dt>
                <dd className="font-semibold">
                  {order.totals.deliveryFee === 0 ? <span className="text-basil">Free</span> : money(order.totals.deliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-charcoal/65">Tax (demo)</dt>
                <dd className="font-semibold">{money(order.totals.tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-charcoal/8 pt-2">
                <dt className="font-display text-base font-extrabold">Total</dt>
                <dd className="font-display text-xl font-extrabold">{money(order.totals.total)}</dd>
              </div>
            </dl>
            <p className="mt-3 text-[11px] text-charcoal/45">Paid with {order.payment} (demo)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
