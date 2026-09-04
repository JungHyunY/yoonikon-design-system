import React from 'react';
import { useTheme } from '../../hooks/useTheme';

export interface MascotProps {
  size?: number;
  className?: string;
  variant?: 'tactical' | 'tactical-dark' | 'tactical-light' | 'friendly' | 'geometric' | 'everland';
}

export const YoonikonMascot: React.FC<MascotProps> = ({
  size = 48,
  className = '',
  variant = 'tactical'
}) => {
  const { theme } = useTheme();

  let src = '/assets/yoonikon_tactical_logo_dark.svg';
  if (variant === 'tactical') {
    src = theme === 'light' ? '/assets/yoonikon_tactical_logo_light.svg' : '/assets/yoonikon_tactical_logo_dark.svg';
  } else if (variant === 'tactical-light') {
    src = '/assets/yoonikon_tactical_logo_light.svg';
  } else if (variant === 'tactical-dark') {
    src = '/assets/yoonikon_tactical_logo_dark.svg';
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
