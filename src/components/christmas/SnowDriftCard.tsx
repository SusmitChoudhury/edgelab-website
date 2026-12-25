'use client';

import React from 'react';
import { SnowLedge } from './SnowLedge';

interface SnowDriftCardProps {
  children: React.ReactNode;
  className?: string;
  highlighted?: boolean;
}

/**
 * Interactive Christmas Pricing Card Wrapper
 * Places real accumulated drifted snow strictly ABOVE the top border of the card
 * using SnowLedge so cursor/finger sweeping carves & blasts crystal snow cleanly
 * without intersecting internal text or clipping inside borders.
 */
export const SnowDriftCard: React.FC<SnowDriftCardProps> = ({
  children,
  className = '',
  highlighted = false,
}) => {
  return (
    <div className={`relative rounded-3xl overflow-visible ${className}`}>
      <SnowLedge
        variant="card"
        peakHeight={highlighted ? 19 : 16}
        insetPx={14}
        highlighted={highlighted}
      />
      {children}
    </div>
  );
};
