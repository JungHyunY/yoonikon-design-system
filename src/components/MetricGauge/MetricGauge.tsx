import React from 'react';

export interface MetricGaugeProps {
  label: string;
  value: number; // 0 to 100
  unit?: string;
  status?: 'nominal' | 'warning' | 'alert';
  segments?: number;
  className?: string;
}

export const MetricGauge: React.FC<MetricGaugeProps> = ({
  label,
  value,
  unit = '%',
  status = 'nominal',
  segments = 16,
  className = ''
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  const activeCount = Math.round((clamped / 100) * segments);

  const statusColors = {
    nominal: {
      active: 'bg-yoonikon-olive-500 shadow-sm shadow-yoonikon-olive-500/50',
      diode: 'bg-emerald-500',
      text: 'text-yoonikon-olive-700 dark:text-yoonikon-olive-300'
    },
    warning: {
      active: 'bg-amber-500 shadow-sm shadow-amber-500/50',
      diode: 'bg-amber-500',
      text: 'text-amber-800 dark:text-amber-400'
    },
    alert: {
      active: 'bg-rose-500 shadow-sm shadow-rose-500/50',
      diode: 'bg-rose-500',
      text: 'text-rose-700 dark:text-rose-400'
    }
  };

  const current = statusColors[status];

  return (
    <div className={`p-4 rounded-2xl bg-slate-100/80 dark:bg-[#18181b] border border-slate-300 dark:border-yoonikon-titanium-800 font-mono select-none ${className}`}>
      <div className="flex items-center justify-between text-xs mb-2">
        <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-yoonikon-titanium-300">
          <span className={`w-2 h-2 rounded-full ${current.diode} animate-pulse`} />
          <span className="text-[11px] tracking-wider uppercase">{label}</span>
        </div>
        <div className={`font-black text-sm ${current.text}`}>
          {clamped}<span className="text-[10px] ml-0.5 opacity-70">{unit}</span>
        </div>
      </div>

      {/* Discrete Segmented LED Bar */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-black/50 border border-slate-300 dark:border-yoonikon-titanium-800">
        {Array.from({ length: segments }).map((_, idx) => {
          const isActive = idx < activeCount;
          return (
            <div
              key={idx}
              className={`h-3 flex-1 rounded-xs transition-all duration-300 ${
                isActive
                  ? current.active
                  : 'bg-slate-300 dark:bg-yoonikon-titanium-800/60 opacity-40'
              }`}
            />
          );
        })}
      </div>

      <div className="flex justify-between text-[9px] text-slate-500 dark:text-yoonikon-titanium-500 mt-1.5">
        <span>00</span>
        <span>LEVEL MONITOR // [RDY]</span>
        <span>100</span>
      </div>
    </div>
  );
};
