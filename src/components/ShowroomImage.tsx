import {useState} from 'react';
import {CarFront} from 'lucide-react';

interface ShowroomImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ShowroomImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Tesla Showroom',
  priority = false,
}: ShowroomImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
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
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
