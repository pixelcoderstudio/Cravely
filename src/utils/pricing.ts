import type { CartItem, DeliveryMethod, Totals } from '../types';

/** Orders at or above this amount qualify for free standard delivery (demo rule). */
export const FREE_DELIVERY_THRESHOLD = 35;

export const DELIVERY_FEES: Record<DeliveryMethod, number> = {
  standard: 3.99,
  express: 6.99,
  pickup: 0,
};

export const DELIVERY_LABELS: Record<DeliveryMethod, { name: string; eta: string; note: string }> = {
  standard: { name: 'Standard delivery', eta: '30–40 min', note: 'Free on orders over $35' },
  express: { name: 'Express delivery', eta: '15–20 min', note: 'Priority courier, any order size' },
  pickup: { name: 'Pickup', eta: '10–15 min', note: 'Collect from the Cravely counter' },
};

/** Demonstration tax rate — replace with your local rate. */
export const TAX_RATE = 0.08;

export interface Coupon {
  code: string;
  type: 'percent' | 'fixed' | 'freedel';
  value: number;
  min: number;
  description: string;
}

export const COUPONS: Coupon[] = [
  { code: 'FIRST20', type: 'percent', value: 20, min: 0, description: '20% off your first order' },
  { code: 'CRAVELY10', type: 'percent', value: 10, min: 0, description: '10% off your order' },
  { code: 'WELCOME5', type: 'fixed', value: 5, min: 25, description: '$5 off orders over $25' },
  { code: 'MOOD20', type: 'percent', value: 20, min: 50, description: '20% off orders over $50' },
  { code: 'FREEDEL', type: 'freedel', value: 0, min: 0, description: 'Free delivery, any order' },
  { code: 'PIXEL15', type: 'percent', value: 15, min: 30, description: '15% off orders over $30' },
];

export const findCoupon = (code: string | null | undefined): Coupon | undefined => {
  if (!code) return undefined;
  return COUPONS.find((c) => c.code.toLowerCase() === code.trim().toLowerCase());
};

export const validateCoupon = (
  code: string,
  subtotal: number
): { ok: boolean; message: string; coupon?: Coupon } => {
  const coupon = findCoupon(code);
  if (!coupon) {
    return { ok: false, message: 'That code is not valid. Try FIRST20, CRAVELY10 or WELCOME5.' };
  }
  if (subtotal < coupon.min) {
    return { ok: false, message: `${coupon.code} needs a minimum order of $${coupon.min}.` };
  }
  return { ok: true, message: `${coupon.code} applied — ${coupon.description}.`, coupon };
};

const round = (value: number): number => Math.round(value * 100) / 100;

export function calculateTotals(
  items: CartItem[],
  couponCode: string | null,
  method: DeliveryMethod
): Totals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = round(items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0));

  const coupon = findCoupon(couponCode);
  let discount = 0;
  let freeDeliveryCoupon = false;

  if (coupon && subtotal >= coupon.min) {
    if (coupon.type === 'percent') discount = round((subtotal * coupon.value) / 100);
    if (coupon.type === 'fixed') discount = Math.min(coupon.value, subtotal);
    if (coupon.type === 'freedel') freeDeliveryCoupon = true;
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const qualifiesFree = subtotal >= FREE_DELIVERY_THRESHOLD || freeDeliveryCoupon;

  let deliveryFee = DELIVERY_FEES[method];
  if (method === 'pickup') deliveryFee = 0;
  else if (method === 'standard' && qualifiesFree) deliveryFee = 0;
  else if (method === 'express' && freeDeliveryCoupon) deliveryFee = 0;

  const tax = round(discountedSubtotal * TAX_RATE);
  const total = round(discountedSubtotal + deliveryFee + tax);
  const freeDeliveryRemaining = Math.max(0, round(FREE_DELIVERY_THRESHOLD - subtotal));
  const freeDeliveryProgress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return {
    itemCount,
    subtotal,
    discount,
    deliveryFee,
    tax,
    total,
    freeDeliveryRemaining,
    freeDeliveryProgress,
  };
}

export const cartItemKey = (productId: string, selections: { groupId: string; optionId: string }[]): string => {
  const signature = selections
    .map((s) => `${s.groupId}:${s.optionId}`)
    .sort()
    .join('|');
  return `${productId}::${signature}`;
};
