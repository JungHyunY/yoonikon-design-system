import React from 'react';

export interface MascotProps {
  size?: number;
  className?: string;
  variant?: 'friendly' | 'geometric';
}

export const YoonikonMascot: React.FC<MascotProps> = ({
  size = 48,
  className = '',
  variant = 'friendly'
}) => {
  const src = variant === 'friendly' ? '/assets/yoonikon_friendly_logo.svg' : '/assets/yoonikon_logo.svg';

  return (
    <img
      src={src}
      alt="Yoonikon Mascot"
      width={size}
      height={size}
      className={`select-none object-contain rounded-2xl ${className}`}
    />
  );
};
