'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';
import { getSnowCrystalSprites } from '@/lib/christmas/snowSprites';
import { SnowLedge } from './SnowLedge';
import {
  ChristmasStringLights,
  HangingOrnaments,
  WrappedGiftsCluster,
} from './ChristmasDecorations';

interface ChristmasHeroBannerProps {
  compact?: boolean;
  ctaHref?: string;
  showSantaReplay?: boolean;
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
    <path
      d="M60 22L70 37C67 39 63 36 60 39C57 36 53 39 50 37L60 22Z"
      fill="#FFFFFF"
      fillOpacity="0.94"
    />

    {/* Middle Pine Tier */}
    <path d="M60 44L97 92H23L60 44Z" fill="#185134" />
    <path d="M60 44L78 92H23L60 44Z" fill="#236E47" />
    <path
      d="M36 74C42 78 48 73 54 77C60 80 68 74 75 78C80 80 85 77 88 78L97 92H23L36 74Z"
      fill="#FFFFFF"
      fillOpacity="0.22"
    />

    {/* Lower Pine Tier */}
    <path d="M60 72L110 130H10L60 72Z" fill="#123F28" />
    <path d="M60 72L82 130H10L60 72Z" fill="#1B5A3A" />
    <path
      d="M21 116C28 120 35 115 42 119C50 123 58 117 65 120C74 124 84 117 94 121L102 121L110 130H10L21 116Z"
      fill="#FFFFFF"
      fillOpacity="0.28"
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

    {/* Twinkling Ornaments */}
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
    <circle cx="43" cy="80" r="3.3" fill="#3BB371" className="christmas-twinkle" />
    <circle cx="78" cy="108" r="3.8" fill="#E13B3F" className="christmas-twinkle-delayed" />
    <circle cx="36" cy="112" r="3.6" fill="#F7D560" className="christmas-twinkle" />
    <circle cx="59" cy="101" r="3.2" fill="#FFFFFF" className="christmas-twinkle-delayed" />

    {/* Trunk + Ground Snow */}
    <rect x="53" y="130" width="14" height="15" rx="3" fill="#5B3A24" />
    <ellipse cx="60" cy="147" rx="36" ry="5.5" fill="#FFFFFF" fillOpacity="0.95" />
  </svg>
);

/**
 * EdgeLab Interactive Christmas Decoration Strip (Above Hero & Pricing)
 *
 * - Sits cleanly with brushable rooftop snow perched ABOVE its upper border via `<SnowLedge />`.
 * - Displays "40% OFF for All Types of Websites • 26 December" inside a cursor-reactive
 *   message card flanked by decorated Christmas Trees and rotating hexagonal snow crystals.
 * - Wind physics inside the banner scatters falling crystals with fast cursor movement.
 */
export const ChristmasHeroBanner: React.FC<ChristmasHeroBannerProps> = ({
  compact = false,
  ctaHref = '/pricing',
  showSantaReplay = false,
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
  const bannerCursorRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0, lastT: 0, active: false });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const canvas = snowCanvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const sprites = getSnowCrystalSprites();
    if (!sprites.length) return;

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

    const count = isMobile ? 18 : 34;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: isMobile ? 8 + Math.random() * 6 : 10 + Math.random() * 8,
      vy: 0.45 + Math.random() * 0.55,
      baseVx: (Math.random() - 0.5) * 0.3,
      windVx: 0,
      windVy: 0,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.025,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.5 + Math.random() * 0.45,
      spriteIdx: Math.random() < 0.25 ? 3 : Math.floor(Math.random() * 3),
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

      // 1. Lerp parallax message smoothly toward cursor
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

      // 2. Render banner snow crystals + aerodynamic gust wind
      ctx.clearRect(0, 0, w, h);
      const ptr = bannerCursorRef.current;
      const drag = Math.pow(0.94, dt);

      // Apply pending velocity gust
      if (ptr.active && Math.hypot(ptr.vx, ptr.vy) > 1.2) {
        const speed = Math.hypot(ptr.vx, ptr.vy);
        const radius = Math.min(180, 72 + speed * 2.1);
        const rSq = radius * radius;
        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          const rx = f.x - ptr.x;
          const ry = f.y - ptr.y;
          const dSq = rx * rx + ry * ry;
          if (dSq < rSq) {
            const dist = Math.sqrt(dSq) || 1;
            const s = Math.pow(1 - dist / radius, 2);
            f.windVx += ptr.vx * 0.32 * s + (rx / dist) * Math.min(6, speed * 0.2) * s;
            f.windVy += ptr.vy * 0.22 * s + (ry / dist) * Math.min(4, speed * 0.14) * s;
            f.rotSpeed += (ptr.vx >= 0 ? 1 : -1) * 0.04 * s;
          }
        }
        ptr.vx *= 0.45;
        ptr.vy *= 0.45;
      }

      const windBias = curr.x * 0.012;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.025 * dt;
        f.rot += f.rotSpeed * dt;
        f.windVx *= drag;
        f.windVy *= drag;
        f.x += (f.baseVx + Math.sin(f.phase) * 0.28 + f.windVx + windBias) * dt;
        f.y += (f.vy + f.windVy) * dt;

        if (f.y > h + 14) {
          f.y = -12;
          f.x = Math.random() * w;
          f.windVx = 0;
          f.windVy = 0;
        } else if (f.y < -28) {
          f.y = h + 10;
        }
        if (f.x > w + 14) f.x = -12;
        else if (f.x < -14) f.x = w + 12;

        const sp = sprites[f.spriteIdx];
        ctx.globalAlpha = f.alpha;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.drawImage(sp, -f.size * 0.5, -f.size * 0.5, f.size, f.size);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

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
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;

    const ptr = bannerCursorRef.current;
    const now = performance.now();
    if (ptr.active && now - ptr.lastT < 100) {
      ptr.vx = Math.max(-28, Math.min(28, lx - ptr.x));
      ptr.vy = Math.max(-22, Math.min(22, ly - ptr.y));
    }
    ptr.x = lx;
    ptr.y = ly;
    ptr.lastT = now;
    ptr.active = true;

    const nx = (lx / rect.width - 0.5) * 2;
    const ny = (ly / rect.height - 0.5) * 2;
    targetOffsetRef.current = {
      x: Math.max(-28, Math.min(28, nx * 28)),
      y: Math.max(-10, Math.min(10, ny * 10)),
      active: true,
    };
  };

  const handleMouseLeave = () => {
    targetOffsetRef.current.active = false;
    bannerCursorRef.current.active = false;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-3">
      {/* Outer wrapper keeps overflow-visible so snow settles ABOVE the banner top border */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-3xl overflow-visible shadow-[0_14px_45px_rgba(0,0,0,0.45)]"
      >
        {/* Real accumulated snow sitting ON TOP of the main Christmas tab border */}
        <SnowLedge variant="banner" peakHeight={18} insetPx={16} highlighted />

        {/* Clipped inner holiday background */}
        <div
          className={`relative rounded-3xl overflow-hidden border border-[#3BB371]/40 bg-gradient-to-r from-[#0A1E14] via-[#132C1D] to-[#1E1015] ${
            compact ? 'px-4 py-4 sm:px-7 sm:py-5' : 'px-4 py-5 sm:px-8 sm:py-6'
          }`}
        >
          {/* Draped Glowing Christmas String Lights Strand */}
          <ChristmasStringLights
            variant="banner"
            bulbCount={22}
            className="absolute top-0 inset-x-0 h-7 z-20 opacity-95"
          />

          {/* Subtle Hanging Bauble Ornaments in Upper Corners (Desktop/Tablet) */}
          <HangingOrnaments className="hidden md:block absolute top-1 left-20 w-12 h-14 z-10 opacity-90" />
          <HangingOrnaments className="hidden md:block absolute top-1 right-20 w-12 h-14 z-10 opacity-90" />

          {/* Dedicated Scene Crystal Snowfall Canvas */}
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
            {/* Left Christmas Tree + Wrapped Gift Boxes */}
            <div ref={leftTreeRef} className="shrink-0 relative flex items-end will-change-transform">
              <div className="christmas-tree-sway">
                <FestiveChristmasTree
                  variant="left"
                  className={compact ? 'w-12 h-16 sm:w-16 sm:h-20' : 'w-14 h-20 sm:w-20 sm:h-24 lg:w-24 lg:h-28'}
                />
              </div>
              <WrappedGiftsCluster
                size="xs"
                className="-ml-4 sm:-ml-5 mb-0.5 drop-shadow-md"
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
                  <span>26 DECEMBER &bull; CHRISTMAS CELEBRATION</span>
                </div>

                <div className="text-sm sm:text-xl lg:text-2xl font-serif font-bold text-white leading-tight tracking-tight">
                  <span className="text-[#F7D560]">40% OFF</span> for All Types of Websites{' '}
                  <span className="italic font-light text-[#8CF0B9] whitespace-nowrap">
                    &bull; 26 December
                  </span>
                </div>

                <p className="text-[11px] sm:text-xs text-[#E2EFE7]/90 font-mono mt-1 leading-snug">
                  Every package &amp; monthly running cost is{' '}
                  <strong className="text-[#F7D560]">40% OFF</strong> ({starterTier?.price} &ndash;{' '}
                  {ultimateTier?.price})
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                  <Link
                    href={ctaHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#3BB371] hover:bg-[#329f63] text-[#07180F] text-[10px] sm:text-xs font-mono font-bold transition-colors shadow-xs whitespace-nowrap"
                  >
                    <span>Claim 40% Off</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </Link>
                  {showSantaReplay && (
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new CustomEvent('edgelab:replay-santa'))}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#C8282E]/90 hover:bg-[#b02026] text-white text-[10px] font-mono font-semibold border border-[#F7D560]/40 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Sparkles className="w-2.5 h-2.5 text-[#F7D560]" />
                      <span>Fly Santa</span>
                    </button>
                  )}
                  <span className="hidden sm:inline text-[10px] font-mono text-white/75">
                    Brush cursor across snow perched on tabs &amp; cards to clear it
                  </span>
                  <span className="sm:hidden text-[10px] font-mono text-white/75">
                    Swipe across snow on cards to brush away
                  </span>
                </div>
              </div>
            </div>

            {/* Right Christmas Tree + Wrapped Gift Boxes */}
            <div ref={rightTreeRef} className="shrink-0 relative flex items-end will-change-transform">
              <WrappedGiftsCluster
                size="xs"
                flip
                className="-mr-4 sm:-mr-5 mb-0.5 drop-shadow-md relative z-10"
              />
              <div className="christmas-tree-sway-alt">
                <FestiveChristmasTree
                  variant="right"
                  className={compact ? 'w-12 h-16 sm:w-16 sm:h-20' : 'w-14 h-20 sm:w-20 sm:h-24 lg:w-24 lg:h-28'}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
