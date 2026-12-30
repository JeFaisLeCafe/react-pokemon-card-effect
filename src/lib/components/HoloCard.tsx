import type { CSSProperties } from 'react';
import { useHoloEffect } from '../hooks/useHoloEffect';
import type { HoloCardProps } from '../types';

const size = (value?: string | number) => (typeof value === 'number' ? `${value}px` : value);

/** A card that tilts and shines like foil when the pointer moves over it. */
export function HoloCard({
  cardImage,
  alt = '',
  effectType = 'standard',
  intensity = 1,
  foilArea = 'full',
  artWindow = { top: 12, right: 8, bottom: 40, left: 8 },
  foilMask,
  width = 300,
  height,
  className = '',
  style,
  children,
  onClick,
  ...options
}: HoloCardProps) {
  const { ref } = useHoloEffect<HTMLDivElement>(options);

  const variables = {
    width: size(width),
    height: size(height),
    '--holo-intensity': intensity,
    '--holo-art-top': `${artWindow.top}%`,
    '--holo-art-right': `${artWindow.right}%`,
    '--holo-art-bottom': `${artWindow.bottom}%`,
    '--holo-art-left': `${artWindow.left}%`,
    ...(foilMask ? { '--holo-mask': `url("${foilMask}")` } : null),
    ...style,
  } as CSSProperties;

  const content = (
    <span className="holo-card__body">
      {cardImage && <img className="holo-card__image" src={cardImage} alt={alt} draggable={false} />}
      {children && <span className="holo-card__content">{children}</span>}
      <span className="holo-card__foil" aria-hidden="true" />
      <span className="holo-card__glare" aria-hidden="true" />
    </span>
  );

  return (
    <div
      ref={ref}
      className={`holo-card ${className}`.trim()}
      style={variables}
      data-effect={effectType}
      data-area={foilMask ? 'mask' : foilArea}
    >
      {onClick ? (
        <button type="button" className="holo-card__button" onClick={onClick}>
          {content}
        </button>
      ) : (
        content
      )}
    </div>
  );
}

export default HoloCard;
