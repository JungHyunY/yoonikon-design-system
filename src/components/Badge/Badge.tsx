import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'clean' | 'dirty' | 'olive' | 'titanium' | 'gold' | 'neutral' | 'cyan' | 'violet' | 'ranger';
  pulse?: boolean;
  showDiode?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'ranger',
  pulse = false,
  showDiode = false,
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-[-0.01em] border font-mono select-none transition-all duration-200';

  const variants = {
    ranger:
      'bg-[#6B7F42]/15 text-[#8A9A5B] border-[#6B7F42]/35 shadow-[inset_0_1px_0_0_rgba(107,127,66,0.2)]',
    clean:
      'bg-[#005b4b]/[0.09] dark:bg-[#3da591]/[0.12] text-[#005b4b] dark:text-[#83cabd] border-[#005b4b]/25 dark:border-[#3da591]/30',
    dirty:
      'bg-[#c58f2c]/[0.12] dark:bg-[#ffedcb]/[0.1] text-[#755018] dark:text-[#ffedcb] border-[#c58f2c]/30 dark:border-[#ffedcb]/25',
    olive:
      'bg-[#6B7F42]/15 text-[#8A9A5B] border-[#6B7F42]/35',
    titanium:
      'bg-black/[0.04] dark:bg-white/[0.06] text-[#373431] dark:text-[#d9d4cc] border-black/[0.1] dark:border-white/[0.12]',
    gold:
      'bg-[#ffedcb]/60 dark:bg-[#ffedcb]/[0.12] text-[#755018] dark:text-[#ffedcb] border-[#c58f2c]/35 dark:border-[#ffedcb]/30',
    neutral:
      'bg-black/[0.04] dark:bg-white/[0.05] text-[#524d49] dark:text-[#beb9b3] border-black/[0.08] dark:border-white/[0.09]',
    cyan:
      'bg-[#005b4b]/[0.09] dark:bg-[#3da591]/[0.12] text-[#005b4b] dark:text-[#83cabd] border-[#005b4b]/25 dark:border-[#3da591]/30',
    violet:
      'bg-[#ffedcb]/60 dark:bg-[#ffedcb]/[0.12] text-[#755018] dark:text-[#ffedcb] border-[#c58f2c]/35 dark:border-[#ffedcb]/30'
  };

  return (
    <span className={twMerge(clsx(base, variants[variant], className))} {...props}>
      {showDiode && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10B981]"></span>
        </span>
      )}
      {pulse && !showDiode && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current"></span>
        </span>
      )}
      {children}
    </span>
  );
};
