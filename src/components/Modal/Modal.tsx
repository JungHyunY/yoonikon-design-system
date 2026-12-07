import React, { useEffect, useRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showCloseButton?: boolean;
  className?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  size = 'md',
  showCloseButton = true,
  className
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-3xl',
    xl: 'max-w-5xl',
    full: 'max-w-[95vw] h-[90vh]'
  };

  return (
    <div
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={twMerge(
          clsx(
            'w-full flex flex-col rounded-t-2xl sm:rounded-3xl overflow-hidden max-h-[92dvh] transition-all duration-200',
            'bg-[#f6f1eb] dark:bg-[#100f0e]',
            'border border-[#beb9b3]/60 dark:border-[#373431]',
            'shadow-2xl shadow-black/40',
            'text-slate-900 dark:text-[#f6f1eb]',
            sizeClasses[size],
            className
          )
        )}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-start justify-between px-4 py-3.5 sm:px-6 sm:py-5 border-b border-[#beb9b3]/40 dark:border-[#373431]/80">
            <div>
              {title && (
                <h3 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-[#f6f1eb]">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="mt-1 text-xs text-slate-600 dark:text-[#beb9b3]">
                  {subtitle}
                </p>
              )}
            </div>
            {showCloseButton && (
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-500 hover:text-slate-900 dark:text-[#beb9b3] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {/* Content Body */}
        <div className="flex-1 px-4 py-4 sm:px-6 sm:py-5 overflow-y-auto max-h-[75dvh]">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-4 py-3 sm:px-6 sm:py-4 bg-slate-100/60 dark:bg-[#18181b]/60 border-t border-[#beb9b3]/40 dark:border-[#373431]/80 flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
