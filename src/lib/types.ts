import type { CSSProperties, ReactNode, RefObject } from 'react';

/** The available foils. Plain strings ("cosmos") work too. */
export const HoloEffectType = {
  STANDARD: 'standard',
  COSMOS: 'cosmos',
  GALAXY: 'galaxy',
  REVERSE: 'reverse',
  VINTAGE: 'vintage',
  LEGENDARY: 'legendary',
  RADIANT: 'radiant',
  PRISM: 'prism',
  RAINBOW: 'rainbow',
} as const;

export type HoloEffect = (typeof HoloEffectType)[keyof typeof HoloEffectType];

/** Where the foil shows: the whole card, only the artwork, or everything but the artwork. */
export type HoloFoilArea = 'full' | 'art' | 'frame';

/** Position of the artwork inside the card, in % from each edge. */
export interface HoloArtWindow {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface UseHoloEffectOptions {
  /** Maximum tilt in degrees. 0 keeps the card flat. Default 14. */
  maxRotation?: number;
  /** Tilt the card with the phone. iOS also needs a call to `requestGyroscope` from a tap. */
  enableGyroscope?: boolean;
  /** From 1 (calm) to 10 (nervous). Default 5. */
  gyroscopeSensitivity?: number;
  /** Move gently on its own until someone touches the card. */
  autoPlay?: boolean;
}

export interface UseHoloEffectReturn<T extends HTMLElement = HTMLDivElement> {
  ref: RefObject<T | null>;
  /** Asks for motion access where the browser requires it. Call it from a click handler. */
  requestGyroscope: () => Promise<boolean>;
}

export interface HoloCardProps extends UseHoloEffectOptions {
  /** Card image URL. Leave it out to pass your own markup as children. */
  cardImage?: string;
  /** Text alternative of the image. */
  alt?: string;
  effectType?: HoloEffect;
  /** Strength of the foil, from 0 to 1.5. Default 1. */
  intensity?: number;
  foilArea?: HoloFoilArea;
  /** Used when `foilArea` is "art" or "frame". */
  artWindow?: HoloArtWindow;
  /** Image whose opaque parts receive the foil. Replaces `foilArea`. */
  foilMask?: string;
  width?: string | number;
  /** Leave it out to keep the 5:7 ratio of a trading card. */
  height?: string | number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onClick?: () => void;
}
