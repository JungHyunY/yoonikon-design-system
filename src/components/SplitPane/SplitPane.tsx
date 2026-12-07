import React, { useState, useRef, useEffect, useCallback } from 'react';

export interface SplitPaneProps {
  direction?: 'horizontal' | 'vertical';
  initialRatio?: number; // 0.1 to 0.9
  minRatio?: number;
  maxRatio?: number;
  stackOnMobile?: boolean;
  leftPane: React.ReactNode;
  rightPane: React.ReactNode;
  className?: string;
  telemetryTag?: string;
}

export const SplitPane: React.FC<SplitPaneProps> = ({
  direction = 'horizontal',
  initialRatio = 0.5,
  minRatio = 0.15,
  maxRatio = 0.85,
  stackOnMobile = true,
  leftPane,
  rightPane,
  className = '',
  telemetryTag = 'SPLIT_PANE'
}) => {
  const [ratio, setRatio] = useState(initialRatio);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!stackOnMobile || typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, [stackOnMobile]);

  const isHorizontal = direction === 'horizontal' && !isMobile;

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();

      let newRatio = isHorizontal
        ? (e.clientX - rect.left) / rect.width
        : (e.clientY - rect.top) / rect.height;

      newRatio = Math.max(minRatio, Math.min(maxRatio, newRatio));
      setRatio(newRatio);
    },
    [isDragging, isHorizontal, minRatio, maxRatio]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    } else {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, handlePointerMove, handlePointerUp]);

  return (
    <div
      ref={containerRef}
      data-telemetry={telemetryTag}
      className={`relative flex w-full h-full overflow-hidden select-none bg-[#0F1113] border border-[#27272A] rounded-xl ${
        isHorizontal ? 'flex-row' : 'flex-col'
      } ${className}`}
    >
      {/* Primary / Left Pane */}
      <div
        style={{
          flexBasis: `${ratio * 100}%`,
          overflow: 'auto'
        }}
        className="min-h-0 min-w-0"
      >
        {leftPane}
      </div>

      {/* Tactile Splitter Divider */}
      <div
        onPointerDown={handlePointerDown}
        className={`relative z-20 flex items-center justify-center transition-colors group ${
          isHorizontal
            ? 'w-2 cursor-col-resize hover:bg-[#6B7F42]/30 active:bg-[#6B7F42]/60 border-x border-[#27272A]'
            : 'h-2 cursor-row-resize hover:bg-[#6B7F42]/30 active:bg-[#6B7F42]/60 border-y border-[#27272A]'
        } ${isDragging ? 'bg-[#6B7F42]/50' : 'bg-[#18181B]'}`}
      >
        {/* Center Drag Handle Notch */}
        <div
          className={`rounded-full transition-transform ${
            isHorizontal ? 'w-1 h-6' : 'w-6 h-1'
          } ${
            isDragging
              ? 'bg-[#8A9A5B] scale-125 shadow-[0_0_8px_rgba(107,127,66,0.6)]'
              : 'bg-[#52525B] group-hover:bg-[#8A9A5B]'
          }`}
        />
      </div>

      {/* Secondary / Right Pane */}
      <div
        style={{
          flexBasis: `${(1 - ratio) * 100}%`,
          overflow: 'auto'
        }}
        className="min-h-0 min-w-0"
      >
        {rightPane}
      </div>
    </div>
  );
};
