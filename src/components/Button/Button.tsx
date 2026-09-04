import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glow' | 'ghost' | 'danger' | 'outline' | 'tactical';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  telemetryTag?: string;
  showDiode?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      telemetryTag,
      showDiode = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'relative inline-flex items-center justify-center font-bold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-yoonikon-olive-500/50 disabled:opacity-45 disabled:cursor-not-allowed select-none active:scale-[0.98] active:translate-y-0.5 tracking-tight';

    const sizeStyles = {
      sm: 'text-xs px-3 py-1.5 gap-1.5 rounded-lg',
      md: 'text-xs px-4 py-2.5 gap-2 rounded-xl',
      lg: 'text-sm px-5 py-3 gap-2.5 rounded-xl'
    };

    const variantStyles = {
      primary: 'bg-gradient-to-r from-yoonikon-olive-700 via-yoonikon-olive-600 to-yoonikon-olive-500 hover:from-yoonikon-olive-600 hover:to-yoonikon-olive-400 text-white shadow-lg shadow-yoonikon-olive-950/30 border border-yoonikon-olive-400/40 font-extrabold',
      secondary: 'bg-slate-100 hover:bg-slate-200 dark:bg-yoonikon-titanium-800 dark:hover:bg-yoonikon-titanium-700 text-slate-900 dark:text-yoonikon-titanium-100 border border-slate-300 dark:border-yoonikon-titanium-700 shadow-sm',
      glow: 'bg-gradient-to-r from-yoonikon-olive-600 via-[#8A9A5B] to-amber-600 text-white shadow-glow-olive hover:brightness-110 border border-yoonikon-olive-400/50 font-extrabold',
      ghost: 'bg-transparent hover:bg-slate-200/70 dark:hover:bg-yoonikon-titanium-800/80 text-slate-700 dark:text-yoonikon-titanium-300 border border-transparent hover:border-slate-300 dark:hover:border-yoonikon-titanium-700',
      danger: 'bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-950/20 border border-rose-400/30',
      outline: 'bg-transparent border border-yoonikon-olive-600/60 dark:border-yoonikon-olive-500/50 hover:bg-yoonikon-olive-500/10 text-yoonikon-olive-800 dark:text-yoonikon-olive-300 font-bold',
      tactical: 'bg-[#18181b] hover:bg-[#27272a] text-[#f4f4f5] border-y border-yoonikon-olive-500/70 border-x-2 border-x-[#6b7f42] font-mono shadow-md hover:shadow-yoonikon-olive-900/30'
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={twMerge(clsx(baseStyles, sizeStyles[size], variantStyles[variant], className))}
        {...props}
      >
        {/* Subtle status diode */}
        {showDiode && !isLoading && (
          <span className="relative flex h-2 w-2 mr-0.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        )}
        {isLoading ? (
          <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          leftIcon
        )}
        <span>{children}</span>
        {telemetryTag && (
          <span className="ml-1 px-1.5 py-0.2 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-black/30 dark:bg-white/10 text-current opacity-80 border border-current/20">
            {telemetryTag}
          </span>
        )}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = 'Button';
