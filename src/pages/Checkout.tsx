import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  MapPin,
  ShoppingBag,
  Store,
  Truck,
  Wallet,
  Zap,
} from 'lucide-react';
import type { CustomerDetails, DeliveryDetails, DeliveryMethod, Order } from '../types';
import { useStore } from '../context/StoreContext';
import { CheckoutSteps } from '../components/checkout/CheckoutSteps';
import { OrderSummary } from '../components/cart/OrderSummary';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { FoodImage } from '../components/ui/FoodImage';
import { useSEO } from '../hooks/useSEO';
import { DELIVERY_FEES, DELIVERY_LABELS } from '../utils/pricing';
import { isValidEmail, isValidPhone, money } from '../utils/format';
import { BRAND } from '../data/brand';

const STEPS = ['Your details', 'Delivery', 'Method', 'Review', 'Confirmation'];

const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Germany',
  'France',
  'Netherlands',
  'India',
  'Singapore',
  'United Arab Emirates',
  'Other',
];

const METHODS: { id: DeliveryMethod; icon: typeof Truck }[] = [
  { id: 'standard', icon: Truck },
  { id: 'express', icon: Zap },
  { id: 'pickup', icon: Store },
];

const PAYMENT_METHODS = [
  { id: 'demo-card', label: 'Demo card ending 4242', note: 'No card details are collected', icon: CreditCard },
  { id: 'demo-wallet', label: 'Demo wallet', note: 'Simulated instant payment', icon: Wallet },
  { id: 'demo-cash', label: 'Cash on delivery (demo)', note: 'Pay at the door', icon: ShoppingBag },
];

const inputClass =
  'mt-1.5 h-12 w-full rounded-2xl bg-cream px-4 text-sm font-medium text-charcoal placeholder:text-charcoal/35 ring-1 ring-charcoal/10 transition focus:ring-2 focus:ring-cravely focus:outline-none';

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs font-semibold text-cravely-dark">{error}</p>}
    </div>
  );
}

export default function Checkout() {
  useSEO({
    title: 'Checkout',
    description: 'Complete the CRAVELY demonstration checkout. No real payment or order is created.',
  });

  const { cart, profile, location, deliveryMethod, setDeliveryMethod, placeOrder, toast } = useStore();

  const [step, setStep] = useState(0);
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: profile.name,
    email: profile.email,
    phone: profile.phone,
  });
  const [delivery, setDelivery] = useState<DeliveryDetails>(() => {
    const saved = profile.addresses[0];
    return saved
      ? { country: saved.country, city: saved.city, address: saved.address, instructions: saved.instructions }
      : { country: 'United States', city: location.city, address: '', instructions: '' };
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [payment, setPayment] = useState('demo-card');
  const [agreed, setAgreed] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  const validateStep = (current: number) => {
    const next: Record<string, string> = {};
    if (current === 0) {
      if (customer.name.trim().length < 2) next.name = 'Please enter your full name.';
      if (!isValidEmail(customer.email)) next.email = 'Please enter a valid email address.';
      if (!isValidPhone(customer.phone)) next.phone = 'Please enter a valid phone number.';
    }
    if (current === 1 && deliveryMethod !== 'pickup') {
      if (!delivery.country.trim()) next.country = 'Please select a country.';
      if (!delivery.city.trim()) next.city = 'Please enter your city.';
      if (delivery.address.trim().length < 5) next.address = 'Please enter your street address.';
    }
    if (current === 3 && !agreed) {
      next.agreed = 'Please confirm that you understand this is a demonstration.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (validateStep(step)) setStep((value) => Math.min(value + 1, 3));
  };

  const goBack = () => setStep((value) => Math.max(value - 1, 0));

  const submitOrder = () => {
    if (!validateStep(3)) return;
    const method = PAYMENT_METHODS.find((item) => item.id === payment) ?? PAYMENT_METHODS[0];
    const placed = placeOrder({
      customer: {
        name: customer.name.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
      },
      delivery:
        deliveryMethod === 'pickup'
          ? { country: delivery.country, city: delivery.city, address: BRAND.contact.address, instructions: delivery.instructions }
          : delivery,
      method: deliveryMethod,
      payment: method.label,
    });
    setOrder(placed);
    setStep(4);
    toast(`Demo order ${placed.ref} created`);
  };

  if (cart.length === 0 && !order) {
    return (
      <div className="container-x py-16 sm:py-24">
        <EmptyState
          icon={<ShoppingBag className="h-9 w-9" />}
          title="Nothing to check out"
          description="Your bag is empty. Add a few dishes and come back — your details will still be here."
          action={{ label: 'Explore the menu', to: '/menu' }}
        />
      </div>
    );
  }

  return (
    <div className="container-x py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-3xl font-black text-charcoal sm:text-5xl">Checkout</h1>
        <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-butter-soft px-3.5 py-1.5 text-xs font-bold text-charcoal">
          Demonstration checkout — no real payment or order is created.
        </p>
        <div className="mt-7">
          <CheckoutSteps
            steps={STEPS}
            current={step}
            onStepClick={setStep}
            maxReachable={order ? 4 : 3}
          />
        </div>
      </div>

      {step === 4 && order ? (
        <Confirmation order={order} />
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[2rem] bg-white p-6 shadow-card sm:p-8"
              >
                {step === 0 && (
                  <div>
                    <h2 className="font-display text-2xl font-extrabold text-charcoal">Your details</h2>
                    <p className="mt-1 text-sm text-charcoal/60">
                      Where should we send your receipt? Prefilled from your demo profile — edit freely.
                    </p>
                    <div className="mt-6 space-y-4">
                      <Field id="checkout-name" label="Full name" error={errors.name}>
                        <input
                          id="checkout-name"
                          value={customer.name}
                          onChange={(event) => setCustomer({ ...customer, name: event.target.value })}
                          placeholder="Alex Rivera"
                          autoComplete="name"
                          className={inputClass}
                          aria-invalid={!!errors.name}
                        />
                      </Field>
                      <Field id="checkout-email" label="Email address" error={errors.email}>
                        <input
                          id="checkout-email"
                          type="email"
                          value={customer.email}
                          onChange={(event) => setCustomer({ ...customer, email: event.target.value })}
                          placeholder="you@example.com"
                          autoComplete="email"
                          className={inputClass}
                          aria-invalid={!!errors.email}
                        />
                      </Field>
                      <Field id="checkout-phone" label="Phone number" error={errors.phone}>
                        <input
                          id="checkout-phone"
                          type="tel"
                          value={customer.phone}
                          onChange={(event) => setCustomer({ ...customer, phone: event.target.value })}
                          placeholder="+1 555 014 2290"
                          autoComplete="tel"
                          className={inputClass}
                          aria-invalid={!!errors.phone}
                        />
                      </Field>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h2 className="font-display text-2xl font-extrabold text-charcoal">Delivery information</h2>
                    <p className="mt-1 text-sm text-charcoal/60">
                      {deliveryMethod === 'pickup'
                        ? 'You chose pickup — you can skip the address.'
                        : 'Where should we deliver? Choose a saved address or type a new one.'}
                    </p>

                    {profile.addresses.length > 0 && deliveryMethod !== 'pickup' && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {profile.addresses.map((address) => (
                          <button
                            key={address.id}
                            type="button"
                            onClick={() =>
                              setDelivery({
                                country: address.country,
                                city: address.city,
                                address: address.address,
                                instructions: address.instructions,
                              })
                            }
                            className="inline-flex items-center gap-1.5 rounded-full bg-beige px-3.5 py-2 text-xs font-bold text-charcoal transition hover:bg-cravely hover:text-white"
                          >
                            <MapPin className="h-3.5 w-3.5" /> {address.label}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="mt-6 space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field id="checkout-country" label="Country" error={errors.country}>
                          <select
                            id="checkout-country"
                            value={delivery.country}
                            onChange={(event) => setDelivery({ ...delivery, country: event.target.value })}
                            className={inputClass}
                            aria-invalid={!!errors.country}
                          >
                            <option value="">Select country</option>
                            {COUNTRIES.map((country) => (
                              <option key={country} value={country}>
                                {country}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field id="checkout-city" label="City" error={errors.city}>
                          <input
                            id="checkout-city"
                            value={delivery.city}
                            onChange={(event) => setDelivery({ ...delivery, city: event.target.value })}
                            placeholder="Portland"
                            autoComplete="address-level2"
                            className={inputClass}
                            aria-invalid={!!errors.city}
                          />
                        </Field>
                      </div>

                      {deliveryMethod === 'pickup' ? (
                        <div className="rounded-2xl bg-cream p-4">
                          <p className="text-xs font-bold tracking-wide text-charcoal/50 uppercase">Pickup location</p>
                          <p className="mt-1 font-display text-base font-bold text-charcoal">{BRAND.contact.address}</p>
                        </div>
                      ) : (
                        <Field id="checkout-address" label="Street address" error={errors.address}>
                          <input
                            id="checkout-address"
                            value={delivery.address}
                            onChange={(event) => setDelivery({ ...delivery, address: event.target.value })}
                            placeholder="742 Alder Street, Apt 4B"
                            autoComplete="street-address"
                            className={inputClass}
                            aria-invalid={!!errors.address}
                          />
                        </Field>
                      )}

                      <Field id="checkout-instructions" label="Delivery instructions (optional)">
                        <textarea
                          id="checkout-instructions"
                          value={delivery.instructions}
                          onChange={(event) => setDelivery({ ...delivery, instructions: event.target.value })}
                          placeholder="Ring the bell twice, leave at the door…"
                          rows={3}
                          className="mt-1.5 w-full rounded-2xl bg-cream p-4 text-sm font-medium text-charcoal placeholder:text-charcoal/35 ring-1 ring-charcoal/10 transition focus:ring-2 focus:ring-cravely focus:outline-none"
                        />
                      </Field>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="font-display text-2xl font-extrabold text-charcoal">Delivery method</h2>
                    <p className="mt-1 text-sm text-charcoal/60">
                      Times are sample estimates. Totals update immediately.
                    </p>
                    <div className="mt-6 space-y-3" role="radiogroup" aria-label="Delivery method">
                      {METHODS.map((method) => {
                        const Icon = method.icon;
                        const info = DELIVERY_LABELS[method.id];
                        const active = deliveryMethod === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setDeliveryMethod(method.id)}
                            className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                              active
                                ? 'border-cravely bg-cravely-soft/45 shadow-[0_12px_26px_-16px_rgba(243,107,63,0.9)]'
                                : 'border-charcoal/8 hover:border-charcoal/25'
                            }`}
                          >
                            <span
                              className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${
                                active ? 'bg-cravely text-white' : 'bg-beige text-charcoal'
                              }`}
                            >
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-display text-base font-extrabold text-charcoal">
                                {info.name}
                              </span>
                              <span className="block text-xs text-charcoal/60">
                                {info.eta} · {info.note}
                              </span>
                            </span>
                            <span className="font-display text-sm font-extrabold text-charcoal">
                              {DELIVERY_FEES[method.id] === 0 ? 'Free' : money(DELIVERY_FEES[method.id])}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="font-display text-2xl font-extrabold text-charcoal">Order review</h2>
                    <p className="mt-1 text-sm text-charcoal/60">
                      Check everything over, choose a demo payment method and place your demo order.
                    </p>

                    <ul className="mt-5 space-y-3">
                      {cart.map((item) => (
                        <li key={item.key} className="flex items-center gap-3 rounded-2xl bg-cream p-3">
                          <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                            <FoodImage src={item.image} alt={item.name} width={160} className="h-full w-full object-cover" />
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
                          <span className="font-display text-sm font-extrabold text-charcoal">
                            {money(item.unitPrice * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl bg-cream p-4">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold tracking-wide text-charcoal/50 uppercase">Customer</p>
                          <button
                            type="button"
                            onClick={() => setStep(0)}
                            className="text-xs font-bold text-cravely hover:underline"
                          >
                            Edit
                          </button>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-charcoal">{customer.name}</p>
                        <p className="text-xs text-charcoal/60">{customer.email}</p>
                        <p className="text-xs text-charcoal/60">{customer.phone}</p>
                      </div>
                      <div className="rounded-2xl bg-cream p-4">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold tracking-wide text-charcoal/50 uppercase">
                            {deliveryMethod === 'pickup' ? 'Pickup' : 'Delivery'}
                          </p>
                          <button
                            type="button"
                            onClick={() => setStep(deliveryMethod === 'pickup' ? 2 : 1)}
                            className="text-xs font-bold text-cravely hover:underline"
                          >
                            Edit
                          </button>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-charcoal">
                          {DELIVERY_LABELS[deliveryMethod].name}
                        </p>
                        {deliveryMethod === 'pickup' ? (
                          <p className="text-xs text-charcoal/60">{BRAND.contact.address}</p>
                        ) : (
                          <>
                            <p className="text-xs text-charcoal/60">
                              {delivery.address}, {delivery.city}
                            </p>
                            <p className="text-xs text-charcoal/60">{delivery.country}</p>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="text-xs font-bold tracking-wide text-charcoal/50 uppercase">
                        Demo payment method
                      </p>
                      <div className="mt-2.5 space-y-2" role="radiogroup" aria-label="Payment method">
                        {PAYMENT_METHODS.map((method) => {
                          const Icon = method.icon;
                          const active = payment === method.id;
                          return (
                            <button
                              key={method.id}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setPayment(method.id)}
                              className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${
                                active ? 'border-cravely bg-cravely-soft/45' : 'border-charcoal/8 hover:border-charcoal/25'
                              }`}
                            >
                              <Icon className={`h-5 w-5 ${active ? 'text-cravely' : 'text-charcoal/50'}`} />
                              <span className="flex-1">
                                <span className="block text-sm font-bold text-charcoal">{method.label}</span>
                                <span className="block text-xs text-charcoal/55">{method.note}</span>
                              </span>
                              {active && <Check className="h-4 w-4 text-cravely" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl bg-butter-soft p-4">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(event) => {
                          setAgreed(event.target.checked);
                          if (errors.agreed) setErrors({});
                        }}
                        className="mt-0.5 h-4 w-4 accent-[#F36B3F]"
                      />
                      <span className="text-xs leading-relaxed text-charcoal/80">
                        I understand this is a <strong>demonstration</strong>. No real payment is taken, no food is
                        prepared and the order is stored only in my browser.
                      </span>
                    </label>
                    {errors.agreed && (
                      <p className="mt-2 text-xs font-semibold text-cravely-dark">{errors.agreed}</p>
                    )}
                  </div>
                )}

                <div className="mt-8 flex items-center justify-between gap-3">
                  {step > 0 ? (
                    <Button variant="ghost" size="md" onClick={goBack}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                  ) : (
                    <Link
                      to="/cart"
                      className="inline-flex items-center gap-2 text-sm font-bold text-charcoal/60 hover:text-cravely"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back to bag
                    </Link>
                  )}

                  {step < 3 ? (
                    <Button variant="primary" size="lg" onClick={goNext}>
                      Continue <ArrowRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button variant="primary" size="lg" onClick={submitOrder}>
                      Place demo order
                    </Button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <OrderSummary />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Confirmation({ order }: { order: Order }) {
  const { toast } = useStore();
  const firstName = order.customer.name.split(' ')[0];

  const copyRef = async () => {
    try {
      await navigator.clipboard.writeText(order.ref);
    } catch {
      // Clipboard may be unavailable.
    }
    toast(`Order reference ${order.ref} copied`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-[2.5rem] bg-white shadow-card"
    >
      <div className="bg-basil px-6 py-10 text-center text-white sm:px-10">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white text-basil shadow-soft"
        >
          <CheckCircle2 className="h-10 w-10" />
        </motion.span>
        <h2 className="mt-5 font-display text-3xl font-black sm:text-4xl">Thank you, {firstName}!</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-white/85">
          Your demo order is confirmed. Nothing has been charged and no real order was created.
        </p>
        <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-white/15 px-5 py-2.5">
          <span className="text-xs font-bold tracking-[0.16em] text-white/75 uppercase">Order ref</span>
          <span className="font-display text-lg font-black">{order.ref}</span>
          <button
            type="button"
            onClick={copyRef}
            className="rounded-full bg-white/20 p-1.5 text-white transition hover:bg-white/30"
            aria-label="Copy order reference"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="p-6 sm:p-10">
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl bg-cream p-4">
            <p className="text-xs font-bold tracking-wide text-charcoal/50 uppercase">Estimated</p>
            <p className="mt-1 font-display text-lg font-extrabold text-charcoal">{order.etaMinutes} min</p>
            <p className="text-xs text-charcoal/55">{DELIVERY_LABELS[order.method].name}</p>
          </div>
          <div className="rounded-2xl bg-cream p-4">
            <p className="text-xs font-bold tracking-wide text-charcoal/50 uppercase">Payment</p>
            <p className="mt-1 font-display text-base font-extrabold text-charcoal">{order.payment}</p>
            <p className="text-xs text-charcoal/55">Demo only</p>
          </div>
          <div className="rounded-2xl bg-cream p-4">
            <p className="text-xs font-bold tracking-wide text-charcoal/50 uppercase">Total</p>
            <p className="mt-1 font-display text-lg font-extrabold text-charcoal">{money(order.totals.total)}</p>
            <p className="text-xs text-charcoal/55">{order.totals.itemCount} items</p>
          </div>
        </div>

        <ul className="mt-6 divide-y divide-charcoal/8">
          {order.items.map((item) => (
            <li key={item.key} className="flex items-center gap-3 py-3">
              <span className="h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                <FoodImage src={item.image} alt={item.name} width={160} className="h-full w-full object-cover" />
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
              </span>
              <span className="font-display text-sm font-extrabold">{money(item.unitPrice * item.quantity)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button to={`/track/${order.ref}`} variant="primary" size="lg">
            Track your order <ArrowRight className="h-4 w-4" />
          </Button>
          <Button to="/menu" variant="outline" size="lg">
            Back to menu
          </Button>
        </div>

        <p className="mt-6 text-center text-xs text-charcoal/45">
          This order is saved in your browser only. Clear it any time from your account.
        </p>
      </div>
    </motion.div>
  );
}
