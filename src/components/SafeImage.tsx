import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#E9DDCB] to-[#DECBB3] dark:from-[#26201C] dark:to-[#1B1613] text-[#5B5046] dark:text-[#CBBBA7] p-4 text-center ${className}`}
      >
        <Utensils className="w-7 h-7 opacity-60 mb-2" />
        <span className="text-xs font-medium">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E9DDCB] dark:bg-[#231D19] ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#E9DDCB] via-[#F4ECE1] to-[#E9DDCB] dark:from-[#231D19] dark:via-[#2E2722] dark:to-[#231D19] animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'
        } ${imgClassName}`}
      />
    </div>
  );
};
