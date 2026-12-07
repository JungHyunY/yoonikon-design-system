import React from 'react';
import { useTheme } from '../../hooks/useTheme';

export interface MascotProps {
  size?: number;
  className?: string;
  variant?: 'default' | 'dark' | 'light' | 'friendly' | 'geometric' | 'everland';
}

export const YoonikonMascot: React.FC<MascotProps> = ({
  size = 48,
  className = '',
  variant = 'default'
}) => {
  const { theme } = useTheme();

  let src = '/assets/yoonikon_brand_logo_dark.svg';
  if (variant === 'default') {
    src = theme === 'light' ? '/assets/yoonikon_brand_logo_light.svg' : '/assets/yoonikon_brand_logo_dark.svg';
  } else if (variant === 'light') {
    src = '/assets/yoonikon_brand_logo_light.svg';
  } else if (variant === 'dark') {
    src = '/assets/yoonikon_brand_logo_dark.svg';
  } else if (variant === 'friendly') {
    src = '/assets/yoonikon_friendly_logo.svg';
  } else if (variant === 'geometric') {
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
