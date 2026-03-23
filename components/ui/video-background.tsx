'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface VideoBackgroundProps {
  src: string;
  fallbackSrc?: string;
  overlayOpacity?: number;
  className?: string;
}

export function VideoBackground({
  src,
  fallbackSrc,
  overlayOpacity = 0.6,
  className,
}: VideoBackgroundProps) {
  const [videoError, setVideoError] = useState(false);

  return (
    <div className={cn('relative w-full h-full overflow-hidden', className)}>
      {/* Video */}
      {!videoError && (
        <video
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoError(true)}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}

      {/* Fallback Image */}
      {(videoError || fallbackSrc) && fallbackSrc && (
        <img
          src={fallbackSrc}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />
    </div>
  );
}
