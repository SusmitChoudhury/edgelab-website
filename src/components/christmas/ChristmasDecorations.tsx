'use client';

import React from 'react';

interface ChristmasStringLightsProps {
  /** Number of bulbs across the span */
  bulbCount?: number;
  /** Visual density and drop sizing */
  variant?: 'navbar' | 'banner' | 'section';
  className?: string;
}

const BULB_PALETTE = [
  { color: '#F7D560', glow: 'rgba(247,213,96,0.75)', cls: 'christmas-bulb-a' }, // Champagne Gold
  { color: '#E13B3F', glow: 'rgba(225,59,63,0.78)', cls: 'christmas-bulb-b' },  // Ruby Red
  { color: '#3BB371', glow: 'rgba(59,179,113,0.78)', cls: 'christmas-bulb-c' }, // Emerald
  { color: '#FFF4CC', glow: 'rgba(255,244,204,0.75)', cls: 'christmas-bulb-a' }, // Warm Pearl
] as const;

/**
 * Draped Catenary String Lights Strand
 *
 * Draws an organic scalloped holiday wire dipping subtly between sockets,
 * fitted with brass caps, glass teardrop bulbs, filament highlights, and GPU glow pulses.
 * Uses aspect-matched mobile (400px) and desktop (1280px) strands so bulbs keep
 * crisp teardrop proportions on both 390px phones and widescreen desktops.
 */
export const ChristmasStringLights: React.FC<ChristmasStringLightsProps> = ({
  bulbCount = 22,
  variant = 'banner',
  className = '',
}) => {
  const height = variant === 'navbar' ? 28 : 34;

  const renderStrandSVG = (
    viewW: number,
    strandCount: number,
    scope: string,
    visibilityCls: string
  ) => {
    const step = viewW / strandCount;
    const wireParts: string[] = [`M 0 3`];
    for (let i = 0; i < strandCount; i++) {
      const startX = i * step;
      const endX = (i + 1) * step;
      const ctrlX = (startX + endX) * 0.5;
      const sagY = i % 2 === 0 ? 11 : 9.5;
      wireParts.push(`Q ${ctrlX.toFixed(1)} ${sagY.toFixed(1)}, ${endX.toFixed(1)} 4`);
    }
    const wireD = wireParts.join(' ');
    const idPrefix = `${variant}-${scope}`;

    return (
      <svg
        viewBox={`0 0 ${viewW} ${height}`}
        preserveAspectRatio="none"
        className={`${visibilityCls} w-full h-full overflow-visible`}
      >
        <defs>
          <radialGradient id={`bulbHaloGold-${idPrefix}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F7D560" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#F7D560" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`bulbHaloRed-${idPrefix}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E13B3F" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#E13B3F" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`bulbHaloGreen-${idPrefix}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3BB371" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#3BB371" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`bulbHaloWarm-${idPrefix}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4CC" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#FFF4CC" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Draped dark-pine wire */}
        <path
          d={wireD}
          fill="none"
          stroke="#193A27"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {Array.from({ length: strandCount }).map((_, idx) => {
          const bx = (idx + 0.5) * step;
          const by = idx % 2 === 0 ? 7.8 : 6.9;
          const pal = BULB_PALETTE[idx % BULB_PALETTE.length];
          const haloId =
            idx % 4 === 0
              ? `url(#bulbHaloGold-${idPrefix})`
              : idx % 4 === 1
                ? `url(#bulbHaloRed-${idPrefix})`
                : idx % 4 === 2
                  ? `url(#bulbHaloGreen-${idPrefix})`
                  : `url(#bulbHaloWarm-${idPrefix})`;

          return (
            <g key={idx} transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)})`}>
              <circle cx="0" cy="11" r={variant === 'navbar' ? 9 : 11} fill={haloId} className={pal.cls} />
              <rect x="-2.2" y="-1" width="4.4" height="4" rx="1" fill="#8C7430" />
              <rect x="-2.6" y="2.2" width="5.2" height="1.6" rx="0.6" fill="#C9A84E" />
              <g className={pal.cls}>
                <path
                  d="M-3.6 4.2 C-4.0 8.5, -2.9 14.4, 0 15.0 C2.9 14.4, 4.0 8.5, 3.6 4.2 Z"
                  fill={pal.color}
                />
                <ellipse cx="-1.0" cy="8.2" rx="1.15" ry="2.6" fill="#FFFFFF" fillOpacity="0.65" />
              </g>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden w-full ${className}`}
    >
      {renderStrandSVG(400, 9, 'sm', 'sm:hidden block')}
      {renderStrandSVG(1280, bulbCount, 'lg', 'hidden sm:block')}
    </div>
  );
};

/**
 * Festive Wrapped Christmas Gift Stack
 *
 * Layered 3D-styled presents in ruby crimson, deep alpine emerald, and pearled cream
 * tied with satin ribbons & bows. Safe pointer-events-none decorative graphic.
 */
export const WrappedGiftsCluster: React.FC<{
  size?: 'xs' | 'sm' | 'md';
  flip?: boolean;
  className?: string;
}> = ({ size = 'sm', flip = false, className = '' }) => {
  const sizeCls =
    size === 'xs'
      ? 'w-11 h-9 sm:w-12 sm:h-10'
      : size === 'sm'
        ? 'w-14 h-11 sm:w-16 sm:h-12'
        : 'w-20 h-16 sm:w-24 sm:h-20';

  return (
    <svg
      viewBox="0 0 130 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none shrink-0 ${sizeCls} ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      {/* Ground snow shadow */}
      <ellipse cx="64" cy="90" rx="54" ry="4.5" fill="#040C08" fillOpacity="0.45" />

      {/* Back Tall Emerald Gift */}
      <g transform="translate(50, 12)">
        {/* Bow Loops */}
        <path
          d="M23 11 C15 2, 7 7, 15 13 C19 15, 22 13, 23 11 Z"
          fill="#F7D560"
        />
        <path
          d="M23 11 C31 2, 39 7, 31 13 C27 15, 24 13, 23 11 Z"
          fill="#FCE588"
        />
        <circle cx="23" cy="11.5" r="2.8" fill="#E13B3F" />
        {/* Box body */}
        <rect x="4" y="18" width="38" height="58" rx="4" fill="#175435" />
        <rect x="2" y="12" width="42" height="9" rx="2.5" fill="#1E6B44" />
        {/* Gold ribbon */}
        <rect x="19.5" y="12" width="7" height="64" fill="#F7D560" />
        <rect x="4" y="42" width="38" height="5" fill="#F7D560" fillOpacity="0.85" />
      </g>

      {/* Left Ruby Crimson Gift */}
      <g transform="translate(10, 38)">
        <path
          d="M22 10 C15 2, 8 6, 15 12 C18 14, 21 12, 22 10 Z"
          fill="#FCE588"
        />
        <path
          d="M22 10 C29 2, 36 6, 29 12 C26 14, 23 12, 22 10 Z"
          fill="#F7D560"
        />
        <circle cx="22" cy="10.5" r="2.4" fill="#FFFFFF" />
        <rect x="3" y="16" width="38" height="36" rx="4" fill="#B52126" />
        <rect x="1" y="11" width="42" height="8" rx="2.5" fill="#D92F34" />
        <rect x="19" y="11" width="6" height="41" fill="#F7D560" />
        <rect x="3" y="30" width="38" height="4.5" fill="#F7D560" fillOpacity="0.9" />
      </g>

      {/* Front Right Champagne Gold Gift */}
      <g transform="translate(80, 48)">
        <path
          d="M19 9 C13 2, 7 6, 13 11 C16 12.5, 18 11, 19 9 Z"
          fill="#E13B3F"
        />
        <path
          d="M19 9 C25 2, 31 6, 25 11 C22 12.5, 20 11, 19 9 Z"
          fill="#C8282E"
        />
        <circle cx="19" cy="9.5" r="2.2" fill="#FFFFFF" />
        <rect x="2" y="14" width="34" height="28" rx="3.5" fill="#C9A238" />
        <rect x="0.5" y="10" width="37" height="7" rx="2" fill="#F7D560" />
        <rect x="16" y="10" width="6" height="32" fill="#C8282E" />
      </g>
    </svg>
  );
};

/**
 * Hanging Champagne-Gold & Ruby Bauble Ornaments
 */
export const HangingOrnaments: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 88 94"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Left long gold ornament */}
    <g className="christmas-ornament-sway">
      <line x1="22" y1="0" x2="22" y2="42" stroke="#F7D560" strokeOpacity="0.7" strokeWidth="1.2" />
      <rect x="18" y="40" width="8" height="5" rx="1.2" fill="#C9A238" />
      <circle cx="22" cy="58" r="14" fill="#C8282E" />
      <path d="M9 56 Q22 64 35 56" stroke="#F7D560" strokeWidth="1.8" fill="none" />
      <path d="M10 62 Q22 70 34 62" stroke="#F7D560" strokeWidth="1.3" strokeDasharray="2 3" fill="none" />
      <ellipse cx="16.5" cy="51.5" rx="3.5" ry="5" fill="#FFFFFF" fillOpacity="0.28" transform="rotate(-25 16.5 51.5)" />
    </g>

    {/* Right shorter gold filigree ornament */}
    <g className="christmas-ornament-sway" style={{ animationDelay: '0.8s' }}>
      <line x1="62" y1="0" x2="62" y2="26" stroke="#F7D560" strokeOpacity="0.7" strokeWidth="1.2" />
      <rect x="58.5" y="24" width="7" height="4.5" rx="1.2" fill="#3BB371" />
      <circle cx="62" cy="40" r="12" fill="#D4AA3D" />
      <path d="M62 32 L63.8 37.2 L69 37.5 L65 40.8 L66.3 46 L62 43 L57.7 46 L59 40.8 L55 37.5 L60.2 37.2 Z" fill="#FFF8DC" />
      <ellipse cx="57" cy="34.5" rx="2.8" ry="4" fill="#FFFFFF" fillOpacity="0.32" transform="rotate(-20 57 34.5)" />
    </g>
  </svg>
);

/**
 * Pine & Holly Berry Decorative Sprig
 */
export const HollyCornerAccent: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {/* Holly Leaves */}
    <path
      d="M32 28 C18 18, 12 8, 22 4 C28 12, 34 18, 32 28 Z"
      fill="#1F6E43"
      stroke="#3BB371"
      strokeWidth="1"
    />
    <path
      d="M32 28 C44 16, 56 16, 58 26 C48 32, 40 32, 32 28 Z"
      fill="#185735"
      stroke="#3BB371"
      strokeWidth="1"
    />
    <path
      d="M32 28 C26 38, 18 46, 10 42 C14 33, 23 28, 32 28 Z"
      fill="#267D4E"
      stroke="#3BB371"
      strokeWidth="1"
    />
    {/* Three Holly Berries */}
    <circle cx="30" cy="27" r="4.8" fill="#E13B3F" />
    <circle cx="37" cy="31" r="4.4" fill="#C8282E" />
    <circle cx="31.5" cy="35" r="4.4" fill="#E13B3F" />
    <circle cx="28.5" cy="25.2" r="1.4" fill="#FFFFFF" fillOpacity="0.65" />
    <circle cx="35.6" cy="29.4" r="1.2" fill="#FFFFFF" fillOpacity="0.65" />
  </svg>
);
