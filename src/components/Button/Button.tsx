import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'tactical';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  showDiode?: boolean;
  telemetryTag?: string;
}

export const Button: React.FC<ButtonProps> = ({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  showDiode = false,
  telemetryTag,
  children,
  disabled,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-semibold tracking-[-0.01em] rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005b4b]/50 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0a0a0b] disabled:opacity-45 disabled:pointer-events-none cursor-pointer active:scale-[0.985] select-none';

  const variants = {
    primary:
      'bg-gradient-to-b from-[#006956] to-[#005b4b] hover:from-[#007863] hover:to-[#006352] text-[#f6f1eb] border border-[#004136] dark:border-[#3da591]/30 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),0_2px_8px_-2px_rgba(0,91,75,0.45)]',
    secondary:
      'bg-[#ffedcb]/35 dark:bg-[#ffedcb]/[0.12] hover:bg-[#ffedcb]/55 dark:hover:bg-[#ffedcb]/[0.18] text-[#6b4912] dark:text-[#ffedcb] border border-[#c58f2c]/30 dark:border-[#ffedcb]/25 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]',
    outline:
      'bg-white/60 dark:bg-white/[0.03] border border-black/[0.12] dark:border-white/[0.12] text-[#100f0e] dark:text-[#f6f1eb] hover:border-[#005b4b] dark:hover:border-[#3da591]/60 hover:bg-[#005b4b]/[0.04] dark:hover:bg-[#3da591]/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]',
    ghost:
      'bg-transparent text-[#524d49] dark:text-[#beb9b3] hover:text-[#100f0e] dark:hover:text-[#f6f1eb] hover:bg-black/[0.05] dark:hover:bg-white/[0.06]',
    danger:
      'bg-gradient-to-b from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white border border-rose-700/50 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22),0_2px_8px_-2px_rgba(225,29,72,0.4)]',
    tactical:
      'bg-[#100f0e] dark:bg-[#1a1a1d] hover:bg-[#1f1d1b] dark:hover:bg-[#222226] text-[#f6f1eb] border border-black/80 dark:border-white/[0.14] font-mono tracking-wider uppercase text-[11px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]'
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5 rounded-lg',
    md: 'text-xs px-4 py-2.5 gap-2 rounded-xl',
    lg: 'text-sm px-5 py-3 gap-2.5 rounded-xl'
  };

  return (
    <button
      className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-0.5 mr-1.5 h-3.5 w-3.5 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
          <path
            className="opacity-85"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};
