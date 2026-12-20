import type { ReactNode } from 'react';
import { useStore } from '../../context/StoreContext';
import { DELIVERY_LABELS } from '../../utils/pricing';
import { money, pluralize } from '../../utils/format';
import { CouponBox } from './CouponBox';

interface OrderSummaryProps {
  showCoupon?: boolean;
  action?: ReactNode;
  title?: string;
}

/** Cart totals — always computed from the live cart, coupon and delivery method. */
export function OrderSummary({ showCoupon = true, action, title = 'Order summary' }: OrderSummaryProps) {
  const { totals, coupon, deliveryMethod } = useStore();

  return (
    <div className="rounded-3xl bg-white p-5 shadow-card sm:p-6">
      <h3 className="font-display text-lg font-extrabold text-charcoal">{title}</h3>

      {showCoupon && (
        <div className="mt-4">
          <CouponBox />
        </div>
      )}

      <dl className="mt-5 space-y-2.5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-charcoal/65">Subtotal · {pluralize(totals.itemCount, 'item')}</dt>
          <dd className="font-semibold text-charcoal">{money(totals.subtotal)}</dd>
        </div>

        {totals.discount > 0 && (
          <div className="flex items-center justify-between gap-3 text-basil">
            <dt>Discount {coupon ? `(${coupon})` : ''}</dt>
            <dd className="font-semibold">−{money(totals.discount)}</dd>
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <dt className="text-charcoal/65">{DELIVERY_LABELS[deliveryMethod].name}</dt>
          <dd className="font-semibold text-charcoal">
            {totals.deliveryFee === 0 ? <span className="text-basil">Free</span> : money(totals.deliveryFee)}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="text-charcoal/65">Tax (demo 8%)</dt>
          <dd className="font-semibold text-charcoal">{money(totals.tax)}</dd>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-charcoal/8 pt-3">
          <dt className="font-display text-base font-extrabold text-charcoal">Total</dt>
          <dd className="font-display text-2xl font-extrabold text-charcoal">{money(totals.total)}</dd>
        </div>
      </dl>

      {action && <div className="mt-5">{action}</div>}

      <p className="mt-3 text-[11px] leading-relaxed text-charcoal/45">
        Demonstration totals. No real payment is processed.
      </p>
    </div>
  );
}
