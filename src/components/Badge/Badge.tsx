import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'clean' | 'dirty' | 'olive' | 'titanium' | 'gold' | 'neutral' | 'cyan' | 'violet';
  pulse?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'olive',
  pulse = false,
  children,
  ...props
}) => {
  const base = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-tight border font-mono select-none transition-all';

  const variants = {
    clean: 'bg-yoonikon-olive-500/10 text-yoonikon-olive-600 dark:text-yoonikon-olive-400 border-yoonikon-olive-500/30',
    dirty: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    olive: 'bg-yoonikon-olive-500/15 text-yoonikon-olive-700 dark:text-yoonikon-olive-300 border-yoonikon-olive-500/40',
    titanium: 'bg-yoonikon-titanium-500/10 text-slate-700 dark:text-yoonikon-titanium-300 border-yoonikon-titanium-400/30',
    gold: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    neutral: 'bg-slate-100 dark:bg-yoonikon-titanium-800 text-slate-600 dark:text-yoonikon-titanium-300 border-slate-300 dark:border-yoonikon-titanium-700',
    cyan: 'bg-yoonikon-olive-500/15 text-yoonikon-olive-700 dark:text-yoonikon-olive-300 border-yoonikon-olive-500/40',
    violet: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30'
  };

  return (
    <span className={twMerge(clsx(base, variants[variant], className))} {...props}>
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current"></span>
        </span>
      )}
      {children}
    </span>
  );
};
