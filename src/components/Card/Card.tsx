import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'interactive' | 'tactical';
  glow?: 'none' | 'olive' | 'gold' | 'cyan' | 'violet';
  tacticalBrackets?: boolean;
  hudTag?: string;
}

export const Card: React.FC<CardProps> = ({
  className,
  variant = 'default',
  glow = 'none',
  tacticalBrackets = false,
  hudTag,
  children,
  ...props
}) => {
  const baseStyles =
    'relative rounded-2xl p-6 transition-all duration-300 text-[#100f0e] dark:text-[#f6f1eb] yds-specular';

  const variants = {
    default:
      'bg-white/95 dark:bg-[#131315] border border-black/[0.08] dark:border-white/[0.08]',
    glass:
      'bg-white/75 dark:bg-[#141416]/75 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.09]',
    interactive:
      'bg-white/95 dark:bg-[#131315] border border-black/[0.08] dark:border-white/[0.08] hover:border-[#005b4b]/45 dark:hover:border-[#3da591]/45 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#005b4b]/[0.06] dark:hover:shadow-black/60 cursor-pointer group',
    tactical:
      'bg-gradient-to-b from-white to-[#faf8f5] dark:from-[#161618] dark:to-[#111113] border border-black/[0.09] dark:border-white/[0.09]'
  };

  const glows = {
    none: '',
    olive: 'ring-1 ring-[#005b4b]/30 dark:ring-[#3da591]/30 shadow-xs',
    gold: 'ring-1 ring-[#c58f2c]/35 dark:ring-[#ffedcb]/25 shadow-xs',
    cyan: 'ring-1 ring-[#005b4b]/30 dark:ring-[#3da591]/35 shadow-xs',
    violet: 'ring-1 ring-[#c58f2c]/35 dark:ring-[#e5b144]/30 shadow-xs'
  };

  return (
    <div
      className={twMerge(clsx(baseStyles, variants[variant], glows[glow], className))}
      {...props}
    >
      {/* Ultra-fine 1px Architectural Viewfinder Hairlines (Leica / Linear Precision) */}
      {(tacticalBrackets || variant === 'tactical') && (
        <>
          <span className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[#005b4b]/45 dark:border-[#3da591]/50 rounded-tl-[2px]" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[#005b4b]/45 dark:border-[#3da591]/50 rounded-tr-[2px]" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-[#005b4b]/45 dark:border-[#3da591]/50 rounded-bl-[2px]" />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-[#005b4b]/45 dark:border-[#3da591]/50 rounded-br-[2px]" />
        </>
      )}

      {/* Sleek Micro-Pill Spec Tag */}
      {hudTag && (
        <span className="pointer-events-none absolute -top-2.5 right-5 px-2 py-0.5 text-[10px] font-mono font-medium tracking-[0.08em] uppercase bg-white dark:bg-[#18181b] text-[#005b4b] dark:text-[#83cabd] border border-black/[0.08] dark:border-white/[0.1] rounded-full shadow-xs">
          {hudTag}
        </span>
      )}

      {children}
    </div>
  );
};
