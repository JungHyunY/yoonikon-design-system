import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glow' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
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
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yoonikon-olive-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

    const sizeStyles = {
      sm: 'text-xs px-3 py-1.5 gap-1.5',
      md: 'text-xs px-4 py-2.5 gap-2',
      lg: 'text-sm px-5 py-3 gap-2.5'
    };

    const variantStyles = {
      primary: 'bg-gradient-to-r from-yoonikon-olive-600 to-yoonikon-olive-500 hover:from-yoonikon-olive-500 hover:to-yoonikon-olive-400 text-white shadow-md shadow-yoonikon-olive-900/30 font-extrabold border border-yoonikon-olive-400/30',
      secondary: 'bg-yoonikon-titanium-100 hover:bg-yoonikon-titanium-200 dark:bg-yoonikon-titanium-800 dark:hover:bg-yoonikon-titanium-700 text-slate-900 dark:text-yoonikon-titanium-100 border border-slate-300 dark:border-yoonikon-titanium-700',
      glow: 'bg-gradient-to-r from-yoonikon-olive-600 via-yoonikon-olive-500 to-amber-600 text-white shadow-glow-olive hover:brightness-110 border border-yoonikon-olive-400/40',
      ghost: 'bg-transparent hover:bg-slate-200/70 dark:hover:bg-yoonikon-titanium-800 text-slate-700 dark:text-yoonikon-titanium-300',
      danger: 'bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-950/20',
      outline: 'bg-transparent border border-yoonikon-olive-600/60 dark:border-yoonikon-olive-500/50 hover:bg-yoonikon-olive-500/10 text-yoonikon-olive-800 dark:text-yoonikon-olive-400'
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={twMerge(clsx(baseStyles, sizeStyles[size], variantStyles[variant], className))}
        {...props}
      >
        {isLoading ? (
          <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          leftIcon
        )}
        <span>{children}</span>
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = 'Button';
