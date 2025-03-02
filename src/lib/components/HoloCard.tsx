import React from 'react';
import { HoloCardProps } from '../types';
import { useHoloEffect } from '../hooks/useHoloEffect';
import HoloEffect from './HoloEffect';
import '../styles/holo-card.scss';

/**
 * Component that renders a holographic Pokémon card
 */
export const HoloCard: React.FC<HoloCardProps> = ({
  cardImage,
  effectType,
  width = 300,
  height = 420,
  enableGyroscope = false,
  className = '',
  style = {},
  children,
  onClick,
}) => {
  // Use the holo effect hook to handle interactions
  const { ref, rotateX, rotateY, isHovering } = useHoloEffect({
    enableGyroscope,
    maxRotation: 10,
  });

  // Convert width and height to string with px if they are numbers
  const widthStyle = typeof width === 'number' ? `${width}px` : width;
  const heightStyle = typeof height === 'number' ? `${height}px` : height;

  // Combine styles
  const cardStyles: React.CSSProperties = {
    ...style,
    width: widthStyle,
    height: heightStyle,
    transform: isHovering ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg)` : 'rotateX(0) rotateY(0)',
  };

  // Generate class names
  const cardClassNames = `holo-card ${isHovering ? 'holo-card--active' : ''} ${className}`;

  return (
    <div
      ref={ref}
      className={cardClassNames}
      style={cardStyles}
      onClick={onClick}
    >
      <div className="holo-card__image-container">
        <img
          src={cardImage}
          alt="Pokémon Card"
          className="holo-card__image"
        />
      </div>
      
      {/* Render the holographic effect when hovering */}
      {isHovering && (
        <HoloEffect
          effectType={effectType}
          rotateX={rotateX}
          rotateY={rotateY}
        />
      )}
      
      {/* Render children if provided */}
      {children && (
        <div className="holo-card__content">
          {children}
        </div>
      )}
    </div>
  );
};

export default HoloCard; 