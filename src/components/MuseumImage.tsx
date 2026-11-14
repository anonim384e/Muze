import React, { useState } from 'react';
import { Landmark } from 'lucide-react';

interface MuseumImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const MuseumImage: React.FC<MuseumImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EBE6DF] text-[#57534E] p-6 text-center border border-[#D6CEBE] ${className}`}
      >
        <Landmark className="w-8 h-8 mb-2 text-[#8B3A1E]" aria-hidden="true" />
        <span className="font-serif text-sm font-medium text-[#1C1917] max-w-xs">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
