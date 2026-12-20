import type { ReactNode } from 'react';
import { Button } from './Button';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: { label: string; to?: string; onClick?: () => void };
  secondary?: { label: string; to?: string; onClick?: () => void };
}

export function EmptyState({ icon, title, description, action, secondary }: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-[2rem] bg-white px-6 py-14 text-center shadow-card">
      <div className="relative mb-6">
        <span className="absolute -inset-3 rounded-full bg-cravely-soft/70" />
        <span className="relative grid h-20 w-20 place-items-center rounded-full bg-cravely text-white shadow-soft">
          {icon}
        </span>
      </div>
      <h3 className="font-display text-2xl font-extrabold text-charcoal">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{description}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {action &&
          (action.to ? (
            <Button to={action.to} variant="primary" size="md">
              {action.label}
            </Button>
          ) : (
            <Button onClick={action.onClick} variant="primary" size="md">
              {action.label}
            </Button>
          ))}
        {secondary &&
          (secondary.to ? (
            <Button to={secondary.to} variant="outline" size="md">
              {secondary.label}
            </Button>
          ) : (
            <Button onClick={secondary.onClick} variant="outline" size="md">
              {secondary.label}
            </Button>
          ))}
      </div>
    </div>
  );
}
