import { Link } from 'react-router-dom';

interface LogoProps {
  light?: boolean;
  className?: string;
  showTagline?: boolean;
}

/** CRAVELY brand mark — a plate with a bite taken out. */
export function Logo({ light = false, className = '', showTagline = false }: LogoProps) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="CRAVELY — back to homepage"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-cravely text-white shadow-[0_10px_22px_-10px_rgba(243,107,63,0.9)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M27.6 12.4a10.2 10.2 0 1 0 0 15.2" stroke="currentColor" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="29.4" cy="20" r="3.3" fill="#F6CD72" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-2xl font-black tracking-tight ${
            light ? 'text-white' : 'text-charcoal'
          }`}
        >
          CRAVELY
        </span>
        {showTagline && (
          <span className={`mt-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase ${light ? 'text-white/60' : 'text-charcoal/55'}`}>
            Good Food. Great Mood.
          </span>
        )}
      </span>
    </Link>
  );
}
