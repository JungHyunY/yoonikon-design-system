import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'solid' | 'gradient-border';
  accentColor?: string;
}

export const Card: React.FC<CardProps> = ({
  className,
  variant = 'glass',
  accentColor,
  children,
  ...props
}) => {
  const base = 'rounded-3xl p-6 transition-all duration-200 relative overflow-hidden';

  const variants = {
    glass: 'bg-white/80 dark:bg-yoonikon-titanium-950/80 backdrop-blur-xl border border-slate-200/80 dark:border-yoonikon-titanium-800/80 shadow-xl shadow-slate-900/5 dark:shadow-none',
    solid: 'bg-white dark:bg-yoonikon-titanium-900 border border-slate-200 dark:border-yoonikon-titanium-800 shadow-md',
    'gradient-border': 'bg-white dark:bg-yoonikon-titanium-950 border border-yoonikon-olive-500/40 shadow-glow-olive'
  };

  return (
    <div className={twMerge(clsx(base, variants[variant], className))} {...props}>
      {accentColor && (
        <div className={clsx('absolute top-0 left-0 right-0 h-1 bg-gradient-to-r', accentColor)} />
      )}
      {children}
    </div>
  );
};
