import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  titleFallback?: string;
  dark?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  titleFallback = 'V5 Tech Innovations',
  dark = false,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center ${
          dark
            ? 'bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-zinc-300'
            : 'bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 text-slate-700'
        } ${className}`}
      >
        <Layers className="w-7 h-7 opacity-60 mb-2" />
        <span className="text-xs font-medium tracking-tight">{titleFallback}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
