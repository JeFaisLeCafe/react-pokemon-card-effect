import React from 'react';
import { HoloEffectProps, HoloEffectType } from '../types';
import '../styles/holo-effects.scss';

/**
 * Component that renders the holographic effect layer
 */
export const HoloEffect: React.FC<HoloEffectProps> = ({
  effectType,
  rotateX,
  rotateY,
  className = '',
}) => {
  // Generate class names based on effect type
  const getEffectClassNames = () => {
    const baseClass = 'holo-effect';
    const effectClass = `${baseClass}--${effectType}`;
    return `${baseClass} ${effectClass} ${className}`;
  };

  // Get specific effect styles based on effect type
  const getEffectStyles = () => {
    const baseStyles: React.CSSProperties = {
      transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
    };

    // Add specific styles based on effect type
    switch (effectType) {
      case HoloEffectType.COSMOS:
        return {
          ...baseStyles,
          backgroundPosition: `${rotateY * 0.5}% ${rotateX * 0.5}%`,
        };
      case HoloEffectType.GALAXY:
        return {
          ...baseStyles,
          backgroundPosition: `${rotateY * 0.7}% ${rotateX * 0.7}%`,
          opacity: 0.7 + Math.abs(rotateY) / 100,
        };
      case HoloEffectType.REVERSE:
        return {
          ...baseStyles,
          backgroundPosition: `${rotateY * 0.3}% ${rotateX * 0.3}%`,
          opacity: 0.8 + Math.abs(rotateY) / 100,
        };
      case HoloEffectType.LEGENDARY:
        return {
          ...baseStyles,
          backgroundPosition: `${rotateY * 0.6}% ${rotateX * 0.6}%`,
          opacity: 0.75 + Math.abs(rotateY) / 80,
        };
      case HoloEffectType.RADIANT:
        return {
          ...baseStyles,
          backgroundPosition: `${rotateY * 0.8}% ${rotateX * 0.8}%`,
          opacity: 0.8 + Math.abs(rotateY) / 70,
        };
      case HoloEffectType.PRISM:
        return {
          ...baseStyles,
          backgroundPosition: `${rotateY * 0.4}% ${rotateX * 0.4}%`,
          opacity: 0.7 + Math.abs(rotateY) / 90,
        };
      case HoloEffectType.RAINBOW:
        return {
          ...baseStyles,
          backgroundPosition: `${rotateY * 0.9}% ${rotateX * 0.9}%`,
          opacity: 0.75 + Math.abs(rotateY) / 60,
        };
      case HoloEffectType.VINTAGE:
        return {
          ...baseStyles,
          backgroundPosition: `${rotateY * 0.5}% ${rotateX * 0.5}%`,
          opacity: 0.65 + Math.abs(rotateY) / 100,
        };
      default:
        return {
          ...baseStyles,
          backgroundPosition: `${rotateY * 0.5}% ${rotateX * 0.5}%`,
        };
    }
  };

  return (
    <div className={getEffectClassNames()} style={getEffectStyles()}>
      <div className="holo-effect__inner" />
    </div>
  );
};

export default HoloEffect; 