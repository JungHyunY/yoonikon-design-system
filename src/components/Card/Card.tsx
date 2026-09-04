import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'solid' | 'gradient-border' | 'tactical-hud';
  accentColor?: string;
  telemetryTag?: string;
  showReticles?: boolean;
}

export const Card: React.FC<CardProps> = ({
  className,
  variant = 'glass',
  accentColor,
  telemetryTag,
  showReticles = false,
  children,
  ...props
}) => {
  const base = 'rounded-3xl p-6 transition-all duration-200 relative overflow-hidden';

  const variants = {
    glass: 'bg-white/85 dark:bg-yoonikon-titanium-950/85 backdrop-blur-xl border border-slate-300/80 dark:border-yoonikon-titanium-800 shadow-xl shadow-slate-900/5 dark:shadow-none',
    solid: 'bg-white dark:bg-yoonikon-titanium-900 border border-slate-300 dark:border-yoonikon-titanium-800 shadow-md',
    'gradient-border': 'bg-white dark:bg-yoonikon-titanium-950 border border-yoonikon-olive-500/40 shadow-glow-olive',
    'tactical-hud': 'bg-slate-50/90 dark:bg-[#121316] border border-yoonikon-olive-500/40 shadow-xl hover:border-yoonikon-olive-500/70'
  };

  return (
    <div className={twMerge(clsx(base, variants[variant], className))} {...props}>
      {/* Laser Top Accent Line */}
      {accentColor && (
        <div className={clsx('absolute top-0 left-0 right-0 h-1 bg-gradient-to-r', accentColor)} />
      )}

      {/* Telemetry Status Bar */}
      {telemetryTag && (
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/80 dark:border-yoonikon-titanium-800 text-[10px] font-mono tracking-widest text-slate-500 dark:text-yoonikon-titanium-400">
          <div className="flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-yoonikon-olive-500 animate-pulse" />
            <span>{telemetryTag}</span>
          </div>
          <span className="opacity-60">[SEC // 01]</span>
        </div>
      )}

      {/* Hairline Corner Reticles for High-Tech HUD feel */}
      {(showReticles || variant === 'tactical-hud') && (
        <>
          <span className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-yoonikon-olive-500/60 pointer-events-none" />
          <span className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-yoonikon-olive-500/60 pointer-events-none" />
          <span className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 border-yoonikon-olive-500/60 pointer-events-none" />
          <span className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-yoonikon-olive-500/60 pointer-events-none" />
        </>
      )}

      {children}
    </div>
  );
};
