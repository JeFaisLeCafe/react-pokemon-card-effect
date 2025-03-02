import { ReactNode, RefObject } from 'react';

/**
 * Types of holographic effects available
 */
export enum HoloEffectType {
  COSMOS = 'cosmos',
  GALAXY = 'galaxy',
  REVERSE = 'reverse',
  VINTAGE = 'vintage',
  LEGENDARY = 'legendary',
  RADIANT = 'radiant',
  PRISM = 'prism',
  RAINBOW = 'rainbow',
  STANDARD = 'standard',
}

/**
 * Base props for the HoloCard component
 */
export interface HoloCardProps {
  /**
   * The card image URL
   */
  cardImage: string;
  
  /**
   * The type of holographic effect to apply
   */
  effectType: HoloEffectType;
  
  /**
   * Width of the card in pixels or CSS units
   */
  width?: string | number;
  
  /**
   * Height of the card in pixels or CSS units
   */
  height?: string | number;
  
  /**
   * Whether to enable gyroscope support for mobile devices
   */
  enableGyroscope?: boolean;
  
  /**
   * Custom class name for the card container
   */
  className?: string;
  
  /**
   * Custom styles for the card container
   */
  style?: React.CSSProperties;
  
  /**
   * Children elements to render inside the card
   */
  children?: ReactNode;
  
  /**
   * Callback when the card is clicked
   */
  onClick?: () => void;
}

/**
 * Props for the HoloEffect component
 */
export interface HoloEffectProps {
  /**
   * The type of holographic effect to apply
   */
  effectType: HoloEffectType;
  
  /**
   * The rotation angle in degrees for the X axis
   */
  rotateX: number;
  
  /**
   * The rotation angle in degrees for the Y axis
   */
  rotateY: number;
  
  /**
   * Custom class name for the effect container
   */
  className?: string;
}

/**
 * Return type for the useHoloEffect hook
 */
export interface UseHoloEffectReturn {
  /**
   * Reference to the element to track mouse movement on
   */
  ref: RefObject<HTMLDivElement>;
  
  /**
   * The rotation angle in degrees for the X axis
   */
  rotateX: number;
  
  /**
   * The rotation angle in degrees for the Y axis
   */
  rotateY: number;
  
  /**
   * Whether the mouse is currently over the element
   */
  isHovering: boolean;
}

/**
 * Options for the useHoloEffect hook
 */
export interface UseHoloEffectOptions {
  /**
   * Maximum rotation angle in degrees
   */
  maxRotation?: number;
  
  /**
   * Whether to enable gyroscope support for mobile devices
   */
  enableGyroscope?: boolean;
  
  /**
   * Sensitivity of the gyroscope effect (1-10)
   */
  gyroscopeSensitivity?: number;
} 