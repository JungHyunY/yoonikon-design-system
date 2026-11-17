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
  segments = 20,
  className = ''
}) => {
  const clamped = Math.max(0, Math.min(100, value));
  const activeCount = Math.round((clamped / 100) * segments);

  const statusColors = {
    nominal: {
      active: 'bg-gradient-to-t from-[#005b4b] to-[#3da591] shadow-[0_0_8px_rgba(61,165,145,0.35)]',
      diode: 'bg-[#3da591]',
      text: 'text-[#005b4b] dark:text-[#83cabd]',
      badge: 'NOMINAL'
    },
    warning: {
      active: 'bg-gradient-to-t from-[#c58f2c] to-[#f5cb74] shadow-[0_0_8px_rgba(245,203,116,0.35)]',
      diode: 'bg-[#f5cb74]',
      text: 'text-[#9b6c1f] dark:text-[#ffedcb]',
      badge: 'ELEVATED'
    },
    alert: {
      active: 'bg-gradient-to-t from-rose-600 to-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.4)]',
      diode: 'bg-rose-500',
      text: 'text-rose-600 dark:text-rose-400',
      badge: 'CRITICAL'
    }
  };

  const current = statusColors[status];

  return (
    <div
      className={`p-4 rounded-2xl bg-white/90 dark:bg-[#141416] border border-black/[0.08] dark:border-white/[0.08] yds-specular font-mono select-none ${className}`}
    >
      <div className="flex items-center justify-between text-xs mb-2.5">
        <div className="flex items-center gap-2 font-medium text-[#524d49] dark:text-[#beb9b3]">
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${current.diode} opacity-60`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${current.diode}`} />
          </span>
          <span className="text-[11px] tracking-[0.06em] uppercase font-semibold text-[#100f0e] dark:text-[#f6f1eb]">
            {label}
          </span>
        </div>
        <div className={`font-bold text-sm tabular-nums tracking-tight ${current.text}`}>
          {clamped}
          <span className="text-[10px] ml-0.5 opacity-70">{unit}</span>
        </div>
      </div>

      {/* Precision Segmented Telemetry Bar */}
      <div className="flex items-center gap-[3px] p-1.5 rounded-xl bg-[#f6f1eb] dark:bg-[#0a0a0b] border border-black/[0.06] dark:border-white/[0.06]">
        {Array.from({ length: segments }).map((_, idx) => {
          const isActive = idx < activeCount;
          return (
            <div
              key={idx}
              className={`h-3.5 flex-1 rounded-[2px] transition-all duration-300 ${
                isActive
                  ? current.active
                  : 'bg-black/[0.08] dark:bg-white/[0.07]'
              }`}
            />
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[10px] text-[#88837d] dark:text-[#6d6863] mt-2 tracking-wider">
        <span>0.0</span>
        <span className="text-[9px] uppercase tracking-[0.14em] text-[#524d49] dark:text-[#88837d]">
          TELEMETRY · {current.badge}
        </span>
        <span>100.0</span>
      </div>
    </div>
  );
};
