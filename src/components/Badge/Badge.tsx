import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'clean' | 'dirty' | 'cyan' | 'violet' | 'gold' | 'neutral';
  pulse?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'cyan',
  pulse = false,
  children,
  ...props
}) => {
  const base = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-tight border font-mono select-none transition-all';

  const variants = {
    clean: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    dirty: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    cyan: 'bg-yoonikon-cyan-500/10 text-yoonikon-cyan-600 dark:text-yoonikon-cyan-400 border-yoonikon-cyan-500/30',
    violet: 'bg-yoonikon-violet-500/10 text-yoonikon-violet-600 dark:text-yoonikon-violet-400 border-yoonikon-violet-500/30',
    gold: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
    neutral: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'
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
