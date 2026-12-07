import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  position?: 'left' | 'right';
  title?: string;
  telemetryTag?: string;
  width?: string;
  children: React.ReactNode;
  className?: string;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  position = 'right',
  title = 'DIAGNOSTIC_DRAWER',
  telemetryTag = 'DRAWER_V1',
  width = 'w-full sm:w-[480px]',
  children,
  className = ''
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Container */}
      <div
        ref={drawerRef}
        className={`fixed top-0 bottom-0 ${position === 'right' ? 'right-0' : 'left-0'} ${width} max-w-[100vw] bg-[#0F1113] border-l border-[#27272A] shadow-2xl flex flex-col z-50 font-sans ${className}`}
      >
        {/* Corner Reticles */}
        <div className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-[#6B7F42] pointer-events-none" />
        <div className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-[#6B7F42] pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 border-[#6B7F42] pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-[#6B7F42] pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between p-3.5 border-b border-[#27272A] bg-[#18181B]/90">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#6B7F42]/20 text-[#8A9A5B] border border-[#6B7F42]/40">
              [{telemetryTag}]
            </span>
            <h3 className="font-mono text-sm font-bold text-[#F4F4F5] tracking-wide">
              {title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#27272A] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
};
