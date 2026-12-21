'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'mark-only' | 'wordmark';
  surface?: 'transparent' | 'white';
  href?: string | null;
  withTagline?: boolean;
  theme?: 'light' | 'dark';
  priority?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'full',
  surface = 'transparent',
  href = '#top',
  withTagline = false,
  theme = 'light',
  priority = false,
}) => {
  const isDark = theme === 'dark';
  const useWhiteSurface = surface === 'white';

  const wordmarkHeights = {
    sm: 'h-6',
    md: 'h-7 sm:h-8',
    lg: 'h-9 sm:h-10',
    xl: 'h-12 sm:h-14',
  };

  const markHeights = {
    sm: 'h-7',
    md: 'h-8',
    lg: 'h-10 sm:h-11',
    xl: 'h-14',
  };

  const isMarkOnly = variant === 'mark-only';

  const logoSrc = isMarkOnly
    ? useWhiteSurface
      ? '/assets/brand/logo-mark-white.png'
      : '/assets/brand/logo-mark.png'
    : useWhiteSurface
      ? '/assets/brand/logo-wordmark-white.png'
      : '/assets/brand/logo-wordmark.png';

  const logoWidth = isMarkOnly ? (useWhiteSurface ? 512 : 370) : useWhiteSurface ? 1136 : 1072;
  const logoHeight = isMarkOnly ? (useWhiteSurface ? 512 : 436) : useWhiteSurface ? 343 : 295;

  const content = (
    <div className={`group inline-flex flex-col items-start select-none ${className}`}>
      <div
        className={`inline-flex items-center transition-transform duration-300 group-hover:scale-[1.03] ${
          useWhiteSurface
            ? `bg-white rounded-xl border border-black/5 shadow-xs ${
                isMarkOnly ? 'p-1.5' : 'px-2.5 py-1.5'
              }`
            : ''
        }`}
      >
        <Image
          src={logoSrc}
          alt={isMarkOnly ? 'EdgeLab' : 'EdgeLab Digital Solutions'}
          width={logoWidth}
          height={logoHeight}
          priority={priority}
          className={`${isMarkOnly ? markHeights[size] : wordmarkHeights[size]} w-auto object-contain block`}
        />
      </div>

      {withTagline && !isMarkOnly && (
        <span
          className={`text-[10px] tracking-[0.14em] uppercase font-medium mt-2 font-mono ${
            isDark ? 'text-[#B6BBD9]/85' : 'text-[#565F45]'
          }`}
        >
          Your business, finally online.
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="EdgeLab Home"
        className="inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3BB371] rounded-lg"
      >
        {content}
      </Link>
    );
  }

  return content;
};
