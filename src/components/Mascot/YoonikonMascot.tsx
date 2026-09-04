import React from 'react';

export interface MascotProps {
  size?: number;
  className?: string;
  variant?: 'friendly' | 'geometric' | 'everland';
}

export const YoonikonMascot: React.FC<MascotProps> = ({
  size = 48,
  className = '',
  variant = 'friendly'
}) => {
  let src = '/assets/yoonikon_friendly_logo.svg';
  if (variant === 'geometric') {
    src = '/assets/yoonikon_logo.svg';
  } else if (variant === 'everland') {
    src = '/assets/yoonikon_everland_mascot.jpg';
  }

  return (
    <img
      src={src}
      alt="Yoonikon Mascot"
      width={size}
      height={size}
      className={`select-none object-cover rounded-2xl ${className}`}
    />
  );
};
