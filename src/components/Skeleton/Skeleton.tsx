import React from 'react';

export interface SkeletonProps {
  variant?: 'card' | 'line' | 'gauge' | 'avatar' | 'rect';
  width?: string | number;
  height?: string | number;
  className?: string;
  telemetryTag?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'card',
  width,
  height,
  className = '',
  telemetryTag = 'SCANNING'
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'avatar':
        return 'w-10 h-10 rounded-full';
      case 'line':
        return 'w-full h-3 rounded';
      case 'gauge':
        return 'w-full h-8 rounded-lg';
      case 'card':
      default:
        return 'w-full h-32 rounded-xl';
    }
  };

  return (
    <div
      style={{
        width: width !== undefined ? width : undefined,
        height: height !== undefined ? height : undefined
      }}
      className={`relative overflow-hidden bg-[#18181B] border border-[#27272A] ${getVariantStyles()} ${className}`}
    >
      {/* Corner Reticles for card variant */}
      {variant === 'card' && (
        <>
          <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-[#6B7F42]/40" />
          <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-[#6B7F42]/40" />
          <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-[#6B7F42]/40" />
          <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-[#6B7F42]/40" />
        </>
      )}

      {/* Radar Scan Laser Beam Animation */}
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-[#6B7F42]/15 to-transparent" />

      {/* Subtle Telemetry Watermark */}
      <span className="absolute bottom-1.5 right-2 font-mono text-[8px] text-[#52525B] select-none tracking-widest opacity-60">
        [{telemetryTag}...]
      </span>
    </div>
  );
};
