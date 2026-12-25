'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';

interface ChristmasHeroBannerProps {
  compact?: boolean;
  ctaHref?: string;
}

const FestiveChristmasTree: React.FC<{ className?: string; variant?: 'left' | 'right' }> = ({
  className = '',
  variant = 'left',
}) => (
  <svg
    viewBox="0 0 120 155"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Glowing Star Topper */}
    <path
      d="M60 4L63.8 13.6L74 14.3L66.1 20.8L68.6 30.8L60 25.2L51.4 30.8L53.9 20.8L46 14.3L56.2 13.6L60 4Z"
      fill="#F7D560"
    />
    <circle cx="60" cy="18" r="10" fill="#F7D560" fillOpacity="0.22" />

    {/* Upper Pine Tier */}
    <path d="M60 22L85 58H35L60 22Z" fill="#1E5F3E" />
    <path d="M60 22L72 58H35L60 22Z" fill="#2A7C52" />
    {/* Snow Frost on Upper Tier */}
    <path
      d="M60 22L70 37C67 39 63 36 60 39C57 36 53 39 50 37L60 22Z"
      fill="#FFFFFF"
      fillOpacity="0.92"
    />

    {/* Middle Pine Tier */}
    <path d="M60 44L97 92H23L60 44Z" fill="#185134" />
    <path d="M60 44L78 92H23L60 44Z" fill="#236E47" />
    <path
      d="M36 74C42 78 48 73 54 77C60 80 68 74 75 78C80 80 85 77 88 78L97 92H23L36 74Z"
      fill="#FFFFFF"
      fillOpacity="0.16"
    />

    {/* Lower Pine Tier */}
    <path d="M60 72L110 130H10L60 72Z" fill="#123F28" />
    <path d="M60 72L82 130H10L60 72Z" fill="#1B5A3A" />
    {/* Snow Frost Edges on Bottom Boughs */}
    <path
      d="M21 116C28 120 35 115 42 119C50 123 58 117 65 120C74 124 84 117 94 121L102 121L110 130H10L21 116Z"
      fill="#FFFFFF"
      fillOpacity="0.22"
    />

    {/* Gold Garland Ribbons */}
    <path
      d="M42 56C54 64 68 64 79 56"
      stroke="#F7D560"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeDasharray="3 4"
      strokeOpacity="0.85"
    />
    <path
      d="M28 89C46 99 74 99 92 89"
      stroke="#F7D560"
      strokeWidth="2"
      strokeLinecap="round"
      strokeDasharray="3 5"
      strokeOpacity="0.85"
    />
    <path
      d="M17 120C40 131 80 131 103 120"
      stroke="#F7D560"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeDasharray="4 5"
      strokeOpacity="0.9"
    />

    {/* Twinkling Ornaments (Crimson, Gold, Emerald) */}
    <circle
      cx={variant === 'left' ? 52 : 68}
      cy="48"
      r="3.2"
      fill="#E13B3F"
      className="christmas-twinkle"
    />
    <circle
      cx={variant === 'left' ? 68 : 50}
      cy="70"
      r="3.6"
      fill="#F7D560"
      className="christmas-twinkle-delayed"
    />
    <circle
      cx="43"
      cy="80"
      r="3.3"
      fill="#3BB371"
      className="christmas-twinkle"
    />
    <circle
      cx="78"
      cy="108"
      r="3.8"
      fill="#E13B3F"
      className="christmas-twinkle-delayed"
    />
    <circle
      cx="36"
      cy="112"
      r="3.6"
      fill="#F7D560"
      className="christmas-twinkle"
    />
    <circle
      cx="59"
      cy="101"
      r="3.2"
      fill="#FFFFFF"
      className="christmas-twinkle-delayed"
    />

    {/* Trunk + Ground Snow */}
    <rect x="53" y="130" width="14" height="15" rx="3" fill="#5B3A24" />
    <ellipse cx="60" cy="147" rx="36" ry="5.5" fill="#FFFFFF" fillOpacity="0.92" />
  </svg>
);

/**
 * EdgeLab Interactive Christmas Decoration Strip (Above Hero & Pricing)
 *
 * Highlights:
 *  - Displays "50% OFF for All Types of Websites — 26 December" in a cursor-reactive
 *    glass holiday badge that follows the laptop cursor cleanly via rAF + GPU transform.
 *  - Flanked by frosted SVG Christmas Trees + local falling snow canvas + twinkling fairy lights.
 *  - Auto-optimizes cleanly on mobile (<768px) with responsive trees, GPU float motion, and zero lag.
 */
export const ChristmasHeroBanner: React.FC<ChristmasHeroBannerProps> = ({
  compact = false,
  ctaHref = '/pricing',
}) => {
  const { pricingTiers } = useCurrency();
  const starterTier = pricingTiers.find((t) => t.id === 'starter');
  const ultimateTier = pricingTiers.find((t) => t.id === 'ultimate');

  const containerRef = useRef<HTMLDivElement | null>(null);
  const messageTrackRef = useRef<HTMLDivElement | null>(null);
  const leftTreeRef = useRef<HTMLDivElement | null>(null);
  const rightTreeRef = useRef<HTMLDivElement | null>(null);
  const snowCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const targetOffsetRef = useRef({ x: 0, y: 0, active: false });
  const currentOffsetRef = useRef({ x: 0, y: 0 });

  // Local subtle snowfall + cursor-smoothing loop inside banner
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const canvas = snowCanvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = container.clientWidth || 1000;
    let h = container.clientHeight || 160;
    let isMobile = window.innerWidth < 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);

    const syncSize = () => {
      w = container.clientWidth || 1000;
      h = container.clientHeight || 160;
      isMobile = window.innerWidth < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    const count = isMobile ? 20 : 38;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 1.9,
      vy: 0.45 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.45 + Math.random() * 0.45,
    }));

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(2, (now - last) / 16.667);
      last = now;

      // 1. Lerp message parallax smoothly towards laptop cursor (or gentle idle sway on mobile)
      const target = targetOffsetRef.current;
      const curr = currentOffsetRef.current;

      const idleX = Math.sin(now * 0.0012) * (isMobile ? 4 : 6);
      const idleY = Math.cos(now * 0.0016) * 2.5;
      const desiredX = target.active && !isMobile ? target.x : idleX;
      const desiredY = target.active && !isMobile ? target.y : idleY;

      curr.x += (desiredX - curr.x) * 0.1;
      curr.y += (desiredY - curr.y) * 0.1;

      if (messageTrackRef.current) {
        const rotY = (curr.x / 28) * 3.5;
        const rotX = -(curr.y / 12) * 3;
        messageTrackRef.current.style.transform = `translate3d(${curr.x.toFixed(2)}px, ${curr.y.toFixed(2)}px, 0) perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
      if (leftTreeRef.current) {
        leftTreeRef.current.style.transform = `translate3d(${(-curr.x * 0.45).toFixed(2)}px, ${(-curr.y * 0.25).toFixed(2)}px, 0)`;
      }
      if (rightTreeRef.current) {
        rightTreeRef.current.style.transform = `translate3d(${(-curr.x * 0.45).toFixed(2)}px, ${(-curr.y * 0.25).toFixed(2)}px, 0)`;
      }

      // 2. Render banner snow & subtle wind deflection
      ctx.clearRect(0, 0, w, h);
      const windBias = curr.x * 0.015;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.025 * dt;
        f.x += (f.vx + Math.sin(f.phase) * 0.25 + windBias) * dt;
        f.y += f.vy * dt;

        if (f.y > h + 4) {
          f.y = -4;
          f.x = Math.random() * w;
        }
        if (f.x > w + 4) f.x = -4;
        else if (f.x < -4) f.x = w + 4;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha.toFixed(2)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1..1
    targetOffsetRef.current = {
      x: Math.max(-28, Math.min(28, nx * 28)),
      y: Math.max(-10, Math.min(10, ny * 10)),
      active: true,
    };
  };

  const handleMouseLeave = () => {
    targetOffsetRef.current.active = false;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative rounded-3xl overflow-hidden border border-[#3BB371]/35 bg-gradient-to-r from-[#0A1E14] via-[#132C1D] to-[#1E1015] shadow-[0_14px_45px_rgba(0,0,0,0.45)] ${
          compact ? 'px-4 py-4 sm:px-7 sm:py-5' : 'px-4 py-5 sm:px-8 sm:py-6'
        }`}
      >
        {/* Top Fairy Lights Strand */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[3px] flex items-center justify-around opacity-90 pointer-events-none"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${
                i % 3 === 0
                  ? 'bg-[#F7D560] christmas-twinkle'
                  : i % 3 === 1
                    ? 'bg-[#E13B3F] christmas-twinkle-delayed'
                    : 'bg-[#3BB371] christmas-twinkle'
              }`}
            />
          ))}
        </div>

        {/* Dedicated Scene Snowfall Canvas */}
        <canvas
          ref={snowCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
        />

        {/* Soft Festive Glow Wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(59,179,113,0.16),transparent_40%),radial-gradient(circle_at_85%_50%,rgba(225,59,63,0.16),transparent_40%),radial-gradient(circle_at_50%_20%,rgba(247,213,96,0.14),transparent_55%)]"
        />

        {/* Main Decorative Layout: Left Christmas Tree + Cursor-Tracked Holiday Message + Right Christmas Tree */}
        <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-5">
          {/* Left Christmas Tree (Always visible on mobile & laptop!) */}
          <div
            ref={leftTreeRef}
            className="shrink-0 will-change-transform christmas-tree-sway"
          >
            <FestiveChristmasTree
              variant="left"
              className={compact ? 'w-12 h-16 sm:w-16 sm:h-20' : 'w-14 h-20 sm:w-20 sm:h-24 lg:w-24 lg:h-28'}
            />
          </div>

          {/* Cursor-Reactive Center Message Card */}
          <div className="flex-1 min-w-0 flex justify-center">
            <div
              ref={messageTrackRef}
              className="will-change-transform w-full max-w-2xl rounded-2xl border border-white/20 bg-white/[0.08] backdrop-blur-md px-3.5 py-2.5 sm:px-6 sm:py-3.5 text-center shadow-[0_10px_30px_rgba(0,0,0,0.32)]"
            >
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C8282E] text-white text-[9px] sm:text-[10px] font-mono font-bold tracking-wider uppercase mb-1.5 shadow-xs">
                <Sparkles className="w-2.5 h-2.5 text-[#F7D560]" />
                <span>26 DECEMBER &bull; CHRISTMAS EVENT</span>
              </div>

              <div className="text-sm sm:text-xl lg:text-2xl font-serif font-bold text-white leading-tight tracking-tight">
                <span className="text-[#F7D560]">50% OFF</span> for All Types of Websites{' '}
                <span className="italic font-light text-[#8CF0B9] whitespace-nowrap">
                  &bull; 26 December
                </span>
              </div>

              <p className="text-[11px] sm:text-xs text-[#E2EFE7]/90 font-mono mt-1 leading-snug">
                Christmas Theme Active: <strong className="text-[#F7D560]">40% OFF</strong> every package &amp; running cost right now (
                {starterTier?.price} &ndash; {ultimateTier?.price})
              </p>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#3BB371] hover:bg-[#329f63] text-[#07180F] text-[10px] sm:text-xs font-mono font-bold transition-colors shadow-xs whitespace-nowrap"
                >
                  <span>Claim 40% Off</span>
                  <ArrowRight className="w-3 h-3 shrink-0" />
                </Link>
                <span className="hidden sm:inline text-[10px] font-mono text-white/70">
                  Move cursor over snow on pricing tabs to brush it off
                </span>
                <span className="sm:hidden text-[10px] font-mono text-white/75">
                  Swipe pricing card snow to clear
                </span>
              </div>
            </div>
          </div>

          {/* Right Christmas Tree (Always visible on mobile & laptop!) */}
          <div
            ref={rightTreeRef}
            className="shrink-0 will-change-transform christmas-tree-sway-alt"
          >
            <FestiveChristmasTree
              variant="right"
              className={compact ? 'w-12 h-16 sm:w-16 sm:h-20' : 'w-14 h-20 sm:w-20 sm:h-24 lg:w-24 lg:h-28'}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
