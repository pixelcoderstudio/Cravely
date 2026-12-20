import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'dark' | 'outline' | 'soft' | 'ghost' | 'white';
export type ButtonSize = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-cravely text-white hover:bg-cravely-dark shadow-[0_12px_28px_-12px_rgba(243,107,63,0.75)] hover:shadow-[0_18px_34px_-12px_rgba(243,107,63,0.9)] hover:-translate-y-0.5',
  dark: 'bg-charcoal text-white hover:bg-charcoal/90 hover:-translate-y-0.5',
  outline: 'border-2 border-charcoal/15 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white',
  soft: 'bg-cravely-soft text-cravely-dark hover:bg-cravely hover:text-white',
  ghost: 'text-charcoal hover:bg-beige',
  white: 'bg-white text-charcoal hover:bg-cream shadow-card hover:-translate-y-0.5',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base',
};

export const btn = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className = '') =>
  `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  to?: string;
  href?: string;
  children: ReactNode;
  className?: string;
}

export function Button({ variant, size, to, href, className, children, ...rest }: ButtonProps) {
  const classes = btn(variant, size, className);
  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
