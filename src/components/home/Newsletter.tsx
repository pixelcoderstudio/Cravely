import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { isValidEmail } from '../../utils/format';

/** Newsletter signup with frontend validation and a success state. */
export function Newsletter() {
  const { subscribeNewsletter, newsletterEmail, toast } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    subscribeNewsletter(email.trim());
    setSubmitted(true);
    toast('You are on the list — something delicious is coming.');
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-cravely px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-butter/30 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-charcoal/20 blur-2xl"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-[0.14em] uppercase">
                <Mail className="h-3.5 w-3.5" /> Cravely Club
              </span>
              <h2 className="mt-4 font-display text-3xl leading-[1.02] font-black text-balance sm:text-5xl">
                Get a Little More Delicious.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                New dishes, secret menu drops and a birthday treat — delivered to your inbox twice a
                month. No spam, ever.
              </p>
            </div>

            <div className="lg:col-span-5">
              {submitted || newsletterEmail ? (
                <div className="rounded-3xl bg-white/15 p-6 backdrop-blur-sm">
                  <CheckCircle2 className="h-8 w-8 text-butter" />
                  <p className="mt-3 font-display text-xl font-extrabold">You are on the list!</p>
                  <p className="mt-1 text-sm text-white/85">
                    We saved <span className="font-semibold">{newsletterEmail ?? email}</span> in this
                    browser. Demo only — no email is sent.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setEmail('');
                    }}
                    className="mt-4 text-sm font-bold text-butter underline underline-offset-4"
                  >
                    Use a different email
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-2 shadow-soft">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (error) setError('');
                      }}
                      placeholder="you@example.com"
                      aria-invalid={!!error}
                      aria-describedby={error ? 'newsletter-error' : undefined}
                      className="h-12 min-w-0 flex-1 rounded-full bg-transparent px-5 text-sm font-medium text-charcoal placeholder:text-charcoal/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-charcoal px-6 text-sm font-bold text-white transition hover:bg-cravely-dark active:scale-[0.98]"
                    >
                      Subscribe <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  {error && (
                    <p id="newsletter-error" className="px-5 pt-2 pb-1 text-xs font-semibold text-cravely-dark">
                      {error}
                    </p>
                  )}
                </form>
              )}
              <p className="mt-3 text-center text-[11px] text-white/70 lg:text-left">
                Frontend demonstration — emails are not stored on a server.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
