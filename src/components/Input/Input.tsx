import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, leftIcon, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5 text-xs">
        {label && (
          <label className="block font-bold text-slate-700 dark:text-slate-300">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3.5 text-slate-400 pointer-events-none flex items-center">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={twMerge(
              clsx(
                'w-full px-4 py-2.5 rounded-xl outline-none font-medium transition-all duration-200',
                'bg-slate-50 dark:bg-yoonikon-titanium-900',
                'border border-slate-300 dark:border-yoonikon-titanium-700',
                'text-slate-900 dark:text-white',
                'placeholder:text-slate-400',
                'focus:border-yoonikon-olive-500 focus:ring-2 focus:ring-yoonikon-olive-500/20',
                leftIcon ? 'pl-10' : 'pl-4',
                error && 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20',
                className
              )
            )}
            {...props}
          />
        </div>
        {error && <p className="text-[11px] text-rose-500 font-medium">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
