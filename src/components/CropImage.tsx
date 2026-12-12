import React, { useEffect, useState } from 'react';
import { type RoomId } from '../data/portfolio';
import {
  ensureArtworkLoaded,
  getArtworkDataUrl,
  subscribeArtworkUpdates,
} from '../utils/artworkRenderer';

interface CropImageProps {
  printIndex: number;
  room?: RoomId;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
  innerRef?: React.RefObject<HTMLDivElement | null>;
}

export const CropImage: React.FC<CropImageProps> = ({
  printIndex,
  room = 'portfolio',
  className = '',
  style,
  ariaLabel,
  innerRef,
}) => {
  const [src, setSrc] = useState<string>(() =>
    getArtworkDataUrl(printIndex, room),
  );

  useEffect(() => {
    let active = true;
    const targetKey = `${room}:${printIndex}`;
    setSrc(getArtworkDataUrl(printIndex, room));

    const unsubscribe = subscribeArtworkUpdates((updatedKey) => {
      if (!active || updatedKey !== targetKey) return;
      setSrc(getArtworkDataUrl(printIndex, room));
    });

    Promise.all([
      ensureArtworkLoaded(printIndex, room),
      document.fonts.ready,
    ]).then(() => {
      if (!active) return;
      setSrc(getArtworkDataUrl(printIndex, room));
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [printIndex, room]);

  return (
    <div
      ref={innerRef}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      className={className}
      style={{
        backgroundImage: `url("${src}")`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        ...style,
      }}
    />
  );
};
