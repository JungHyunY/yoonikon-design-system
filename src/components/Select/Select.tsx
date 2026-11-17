import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  error?: string;
  options: SelectOption[];
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: React.ReactNode;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, size = 'md', leftIcon, ...props }, ref) => {
    const sizeClasses = {
      sm: 'text-xs py-1.5 pl-3 pr-8 rounded-lg',
      md: 'text-xs py-2.5 pl-4 pr-10 rounded-xl',
      lg: 'text-sm py-3 pl-4 pr-12 rounded-xl'
    };

    return (
      <div className="w-full space-y-1.5 text-xs text-left">
        {label && (
          <label className="block font-bold text-slate-700 dark:text-[#beb9b3]">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3.5 text-slate-400 pointer-events-none flex items-center">
              {leftIcon}
            </div>
          )}
          <select
            ref={ref}
            className={twMerge(
              clsx(
                'w-full appearance-none outline-none font-medium transition-all duration-200 cursor-pointer',
                'bg-slate-50 dark:bg-[#18181b]',
                'border border-slate-300 dark:border-[#373431]',
                'text-slate-900 dark:text-[#f6f1eb]',
                'focus:border-[#005b4b] focus:ring-2 focus:ring-[#005b4b]/20',
                sizeClasses[size],
                leftIcon ? 'pl-10' : 'pl-4',
                error && 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20',
                className
              )
            )}
            {...props}
          >
            {options.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                disabled={opt.disabled}
                className="bg-white dark:bg-[#18181b] text-slate-900 dark:text-[#f6f1eb]"
              >
                {opt.label}
              </option>
            ))}
          </select>
          <div className="absolute right-3.5 pointer-events-none text-slate-400">
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
        {error && <p className="text-[11px] text-rose-500 font-medium">{error}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';
