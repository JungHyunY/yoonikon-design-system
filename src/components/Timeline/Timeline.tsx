import React from 'react';

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  desc?: string;
  status?: 'success' | 'warning' | 'danger' | 'info' | 'running';
  telemetryTag?: string;
  metadata?: Record<string, any>;
}

export interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
}

export const Timeline: React.FC<TimelineProps> = ({ events, className = '' }) => {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'success':
        return {
          dot: 'bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.5)]',
          border: 'border-[#10B981]/40'
        };
      case 'warning':
        return {
          dot: 'bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.5)]',
          border: 'border-[#F59E0B]/40'
        };
      case 'danger':
        return {
          dot: 'bg-[#EF4444] shadow-[0_0_8px_rgba(239,68,68,0.5)]',
          border: 'border-[#EF4444]/40'
        };
      case 'running':
        return {
          dot: 'bg-[#8A9A5B] animate-ping',
          border: 'border-[#8A9A5B]/40'
        };
      default:
        return {
          dot: 'bg-[#6B7F42]',
          border: 'border-[#6B7F42]/30'
        };
    }
  };

  return (
    <div className={`relative pl-4 space-y-4 font-sans ${className}`}>
      {/* Central Tactical Line */}
      <div className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-[#27272A]" />

      {events.map((evt) => {
        const style = getStatusColor(evt.status);
        return (
          <div key={evt.id} className="relative flex items-start gap-3 group">
            {/* Status Diode Dot */}
            <div className="relative z-10 flex items-center justify-center w-3.5 h-3.5 mt-1 rounded-full bg-[#0F1113] border border-[#27272A]">
              <span className={`w-2 h-2 rounded-full ${style.dot}`} />
            </div>

            {/* Event Box */}
            <div className="flex-1 bg-[#18181B] p-2.5 rounded-xl border border-[#27272A] hover:border-[#6B7F42]/50 transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                <span className="font-mono text-xs font-bold text-[#F4F4F5]">
                  {evt.title}
                </span>
                <span className="font-mono text-[10px] text-[#A1A1AA]">
                  {evt.time}
                </span>
              </div>

              {evt.telemetryTag && (
                <span className="inline-block font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#6B7F42]/20 text-[#8A9A5B] border border-[#6B7F42]/30 mb-1">
                  [{evt.telemetryTag}]
                </span>
              )}

              {evt.desc && (
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  {evt.desc}
                </p>
              )}

              {evt.metadata && (
                <div className="mt-2 pt-2 border-t border-[#27272A] grid grid-cols-2 gap-1 text-[10px] font-mono text-[#71717A]">
                  {Object.entries(evt.metadata).map(([k, v]) => (
                    <div key={k} className="truncate">
                      <span className="text-[#A1A1AA]">{k}:</span> {String(v)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
