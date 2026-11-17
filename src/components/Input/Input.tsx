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
      <div className="w-full space-y-1.5 text-xs text-left">
        {label && (
          <label className="block font-semibold tracking-[-0.01em] text-[#373431] dark:text-[#d9d4cc]">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3.5 text-[#88837d] pointer-events-none flex items-center">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={twMerge(
              clsx(
                'w-full px-4 py-2.5 rounded-xl outline-none font-medium transition-all duration-200',
                'bg-white dark:bg-[#141416]',
                'border border-black/[0.1] dark:border-white/[0.1]',
                'text-[#100f0e] dark:text-[#f6f1eb]',
                'placeholder:text-[#88837d] dark:placeholder:text-[#6d6863]',
                'shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]',
                'focus:border-[#005b4b] dark:focus:border-[#3da591] focus:ring-2 focus:ring-[#005b4b]/20 dark:focus:ring-[#3da591]/20',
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
