import {useEffect, useRef, useState} from 'react';
import {CarFront} from 'lucide-react';

interface ShowroomImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  aspectWidth?: number;
  aspectHeight?: number;
}

export function ShowroomImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Tesla Showroom',
  priority = false,
  aspectWidth = 1200,
  aspectHeight = 900,
}: ShowroomImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#161920] via-[#1F242D] to-[#111318] text-white/80 p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <CarFront className="w-10 h-10 mb-3 text-white/60" strokeWidth={1.5} />
        <span className="font-display text-sm font-semibold tracking-tight text-white">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={aspectWidth}
      height={aspectHeight}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
