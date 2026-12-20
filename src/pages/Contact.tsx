import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { useSEO } from '../hooks/useSEO';
import { isValidEmail } from '../utils/format';

const TOPICS = ['Order question', 'Delivery', 'Allergens & ingredients', 'Feedback', 'Partnership', 'Other'];

const inputClass =
  'mt-1.5 h-12 w-full rounded-2xl bg-cream px-4 text-sm font-medium text-charcoal placeholder:text-charcoal/35 ring-1 ring-charcoal/10 transition focus:ring-2 focus:ring-cravely focus:outline-none';

export default function Contact() {
  useSEO({
    title: 'Contact & Support',
    description: 'Get in touch with CRAVELY. Contact form, opening hours and customer support details.',
  });

  const { toast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) next.message = 'Please tell us a little more (at least 10 characters).';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
    toast('Message received — thank you! (demo only)');
  };

  return (
    <div className="container-x py-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-cravely-soft px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-cravely-dark uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          Contact
        </span>
        <h1 className="mt-3 font-display text-4xl leading-none font-black text-charcoal sm:text-6xl">
          We would love to hear from you
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70 sm:text-base">
          Questions about an order, allergens or feedback? Send a message and our team will get back to
          you. {BRAND.contact.note}
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl bg-white p-6 shadow-card">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cravely-soft text-cravely-dark">
              <MapPin className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-lg font-extrabold text-charcoal">Visit us</h2>
            <p className="mt-1 text-sm text-charcoal/70">{BRAND.contact.address}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-3xl bg-white p-6 shadow-card">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cravely-soft text-cravely-dark">
                <Phone className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-extrabold text-charcoal">Call</h2>
              <p className="mt-1 text-sm text-charcoal/70">{BRAND.contact.phone}</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-card">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cravely-soft text-cravely-dark">
                <Mail className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-extrabold text-charcoal">Email</h2>
              <p className="mt-1 text-sm text-charcoal/70">{BRAND.contact.email}</p>
            </div>
          </div>

          <div className="rounded-3xl bg-charcoal p-6 text-white">
            <div className="flex items-center gap-2 text-butter">
              <Clock className="h-5 w-5" />
              <h2 className="font-display text-lg font-extrabold text-white">Opening hours</h2>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {BRAND.contact.hours.map((item) => (
                <li key={item.days} className="flex justify-between text-white/75">
                  <span>{item.days}</span>
                  <span className="font-semibold text-white">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-beige/70 p-6">
            <h2 className="font-display text-base font-extrabold text-charcoal">Quick answers</h2>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              {[
                { label: 'Frequently asked questions', to: '/faq' },
                { label: 'Delivery information', to: '/delivery-info' },
                { label: 'Refund policy', to: '/refund-policy' },
                { label: 'Allergen information', to: '/allergen-info' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="group inline-flex items-center gap-1.5 text-cravely hover:underline">
                    {link.label}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[2rem] bg-white p-6 shadow-card sm:p-8">
            {sent ? (
              <div className="py-10 text-center">
                <span className="mx-auto grid h-18 w-18 place-items-center rounded-full bg-basil text-white">
                  <CheckCircle2 className="h-9 w-9" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-extrabold text-charcoal">Message received</h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-charcoal/65">
                  Thanks, {form.name.split(' ')[0] || 'friend'}. In a live store our team would reply to{' '}
                  <span className="font-semibold text-charcoal">{form.email}</span> within one business day.
                  This demo does not send messages.
                </p>
                <Button
                  variant="outline"
                  size="md"
                  className="mt-6"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', email: '', topic: TOPICS[0], message: '' });
                  }}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2 className="font-display text-2xl font-extrabold text-charcoal">Send a message</h2>
                <p className="mt-1 text-sm text-charcoal/60">All fields are required.</p>

                <div className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        value={form.name}
                        onChange={(event) => setForm({ ...form, name: event.target.value })}
                        placeholder="Alex Rivera"
                        className={inputClass}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && <p className="mt-1.5 text-xs font-semibold text-cravely-dark">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(event) => setForm({ ...form, email: event.target.value })}
                        placeholder="you@example.com"
                        className={inputClass}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && <p className="mt-1.5 text-xs font-semibold text-cravely-dark">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(event) => setForm({ ...form, topic: event.target.value })}
                      className={inputClass}
                    >
                      {TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold tracking-wide text-charcoal/65 uppercase">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      value={form.message}
                      onChange={(event) => setForm({ ...form, message: event.target.value })}
                      placeholder="How can we help?"
                      rows={5}
                      className="mt-1.5 w-full rounded-2xl bg-cream p-4 text-sm font-medium text-charcoal placeholder:text-charcoal/35 ring-1 ring-charcoal/10 transition focus:ring-2 focus:ring-cravely focus:outline-none"
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && <p className="mt-1.5 text-xs font-semibold text-cravely-dark">{errors.message}</p>}
                  </div>
                </div>

                <Button type="submit" variant="primary" size="lg" className="mt-6 w-full sm:w-auto">
                  Send message <ArrowRight className="h-4 w-4" />
                </Button>
                <p className="mt-3 text-xs text-charcoal/45">
                  Frontend demonstration — your message is validated but never sent.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
