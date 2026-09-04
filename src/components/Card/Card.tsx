import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'solid' | 'gradient-border' | 'ticket' | 'wonderland';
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
    glass: 'bg-white/80 dark:bg-yoonikon-dark-800/60 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-xl shadow-slate-900/5 dark:shadow-none',
    solid: 'bg-white dark:bg-yoonikon-dark-800 border border-slate-200 dark:border-slate-700/80 shadow-md',
    'gradient-border': 'bg-white dark:bg-yoonikon-dark-900 border border-yoonikon-cyan-500/30 shadow-glow-cyan',
    // Everland Inspired Variants
    ticket: 'bg-gradient-to-br from-amber-500/5 via-white to-amber-500/10 dark:from-amber-500/10 dark:via-yoonikon-dark-800 dark:to-amber-500/5 border-2 border-dashed border-amber-400/40 shadow-xl shadow-amber-500/10',
    wonderland: 'bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-cyan-500/5 dark:from-purple-900/30 dark:via-yoonikon-dark-900 dark:to-cyan-900/30 border border-amber-400/30 shadow-2xl shadow-purple-500/10 backdrop-blur-xl'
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
