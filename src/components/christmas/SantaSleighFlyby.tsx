'use client';

import React, { useEffect, useRef, useState } from 'react';

type FlyState = 'waiting' | 'flying' | 'done';

interface MagicDustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  kind: 'star' | 'dust' | 'gift';
  color: string;
  rot: number;
  vRot: number;
  life: number;
  maxLife: number;
}

const MAGIC_COLORS = ['#F7D560', '#FFF6D1', '#8CF0B9', '#E13B3F'];

/**
 * Illustrated Santa Claus + 3 Reindeer Team Sleigh SVG (facing right)
 */
const SantaSleighSVG: React.FC = () => (
  <svg
    viewBox="0 0 420 135"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto drop-shadow-[0_10px_22px_rgba(0,0,0,0.55)]"
  >
    <defs>
      <radialGradient id="rudolphNoseGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FF3B3F" stopOpacity="1" />
        <stop offset="45%" stopColor="#FF3B3F" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#FF3B3F" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Golden Harness & Reins Connecting Sleigh to All 3 Reindeer */}
    <path
      d="M126 60 Q180 68 232 62 Q290 66 364 56"
      stroke="#F7D560"
      strokeWidth="1.6"
      strokeOpacity="0.88"
      fill="none"
    />
    <path
      d="M126 65 Q178 74 234 69 Q290 73 364 62"
      stroke="#F7D560"
      strokeWidth="1.2"
      strokeOpacity="0.6"
      fill="none"
    />

    {/* ── Sleigh + Overflowing Gifts + Santa (Left Rear) ── */}
    <g transform="translate(8, 22)">
      {/* Overflowing wrapped presents in back of sleigh */}
      <rect x="20" y="25" width="22" height="22" rx="3" fill="#1E6B44" transform="rotate(-12 20 25)" />
      <rect x="28" y="24" width="5" height="22" fill="#F7D560" transform="rotate(-12 20 25)" />
      <rect x="38" y="20" width="20" height="24" rx="3" fill="#E13B3F" transform="rotate(8 38 20)" />
      <rect x="46" y="20" width="4" height="24" fill="#FFFDF4" transform="rotate(8 38 20)" />
      <rect x="50" y="29" width="16" height="16" rx="2.5" fill="#F7D560" />

      {/* Gift Sack */}
      <ellipse cx="44" cy="46" rx="24" ry="18" fill="#7D4A28" />

      {/* Santa Claus Torso, Beard, Waving Hand & Hat */}
      <g transform="translate(60, 4)">
        {/* Red velvet torso */}
        <path d="M12 28 C12 20, 34 20, 34 28 L38 52 L10 52 Z" fill="#C8282E" />
        {/* Waving arm & mitten */}
        <path d="M32 30 L45 14" stroke="#C8282E" strokeWidth="7" strokeLinecap="round" />
        <circle cx="46" cy="13" r="4.2" fill="#FFFFFF" />
        {/* Face + fluffy beard */}
        <circle cx="23" cy="21" r="7.5" fill="#FCD6BA" />
        <path d="M15 22 C16 32, 30 32, 31 22 C28 24, 18 24, 15 22 Z" fill="#FFFFFF" />
        {/* Santa Hat + Pom-pom */}
        <path d="M15 17 C16 7, 29 5, 34 15 Z" fill="#C8282E" />
        <rect x="14" y="15" width="18" height="4.2" rx="2.1" fill="#FFFFFF" />
        <circle cx="35" cy="14" r="3.4" fill="#FFFFFF" />
      </g>

      {/* Sleigh Crimson Body & Gold Scrolls */}
      <path
        d="M14 48 C18 76, 48 80, 108 78 L120 52 C110 48, 98 52, 92 58 L70 58 C56 58, 46 46, 22 44 Z"
        fill="#B51E24"
        stroke="#F7D560"
        strokeWidth="2.4"
      />
      {/* Gold trim band */}
      <path d="M24 61 C54 69, 86 68, 112 61" stroke="#F7D560" strokeWidth="2.5" strokeLinecap="round" />

      {/* Curved Gold Sleigh Runners */}
      <path
        d="M6 88 C18 96, 108 94, 128 84 C135 80, 134 73, 126 73"
        stroke="#F7D560"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />
      <line x1="36" y1="78" x2="36" y2="91" stroke="#F7D560" strokeWidth="3" />
      <line x1="88" y1="79" x2="88" y2="90" stroke="#F7D560" strokeWidth="3" />
    </g>

    {/* ── 3 Prancing Reindeer Team (Middle-to-Right) ── */}
    {[
      { x: 184, y: 40, scale: 0.88, delay: '0s', rudolph: false },
      { x: 256, y: 34, scale: 0.94, delay: '0.14s', rudolph: false },
      { x: 332, y: 26, scale: 1.0, delay: '0.26s', rudolph: true },
    ].map((deer, idx) => (
      <g key={idx} transform={`translate(${deer.x}, ${deer.y}) scale(${deer.scale})`}>
        <g className="christmas-deer-gallop" style={{ animationDelay: deer.delay }}>
          {/* Tail */}
          <path d="M6 34 L1 29" stroke="#C58B58" strokeWidth="3.2" strokeLinecap="round" />
          {/* Hind legs */}
          <path d="M12 42 L2 56" stroke="#7A4926" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M18 42 L13 58" stroke="#945B32" strokeWidth="3.6" strokeLinecap="round" />
          {/* Body */}
          <ellipse cx="26" cy="36" rx="18" ry="10.5" fill="#8C532B" />
          {/* Gold bell collar */}
          <path d="M36 27 L42 38" stroke="#C8282E" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="43" cy="38.5" r="2.6" fill="#F7D560" />
          {/* Prancing front legs */}
          <path d="M38 40 L52 46 L56 42" stroke="#8C532B" strokeWidth="3.6" strokeLinecap="round" fill="none" />
          <path d="M34 42 L44 55" stroke="#734221" strokeWidth="3.6" strokeLinecap="round" />
          {/* Neck & Head */}
          <path d="M37 32 L45 17 L55 18 L52 24 L43 34 Z" fill="#9A5D33" />
          {/* Antlers */}
          <path
            d="M46 16 L43 4 M44 10 L38 7 M45 8 L49 3"
            stroke="#DFC79E"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M49 16 L51 5 M50 11 L55 8"
            stroke="#DFC79E"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Ear + Eye */}
          <ellipse cx="43" cy="17" rx="3" ry="1.6" fill="#7A4926" transform="rotate(-25 43 17)" />
          <circle cx="49" cy="18.5" r="1.1" fill="#0B1210" />
          {/* Lead deer Rudolph's glowing red nose */}
          {deer.rudolph ? (
            <g>
              <circle cx="56" cy="20.5" r="10" fill="url(#rudolphNoseGlow)" />
              <circle cx="56" cy="20.5" r="2.8" fill="#FF3B3F" />
              <circle cx="55.3" cy="19.8" r="0.9" fill="#FFFFFF" />
            </g>
          ) : (
            <circle cx="55.5" cy="20.5" r="1.8" fill="#2A180D" />
          )}
        </g>
      </g>
    ))}
  </svg>
);

/**
 * Homepage Santa & Reindeer Flyby on Page Refresh / Load
 *
 * - Automatically triggers once per page load/refresh right after the brand intro finishes revealing
 *   (or after a brief initial delay if intro skipped/completed).
 * - Santa & his 3 reindeer cross the upper homepage sky smoothly left-to-right at 60fps via GPU
 *   `translate3d`, emitting twinkling stardust and falling mini presents onto a lightweight canvas.
 * - Also listens for `window.dispatchEvent(new CustomEvent('edgelab:replay-santa'))` for one-click replay.
 */
export const SantaSleighFlyby: React.FC = () => {
  const [flyState, setFlyState] = useState<FlyState>('waiting');
  const [passCount, setPassCount] = useState(0);
  const sleighRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const startFlightRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      queueMicrotask(() => setFlyState('done'));
      return;
    }

    if (sleighRef.current) {
      sleighRef.current.style.transform = 'translate3d(-360px, 30px, 0)';
    }

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null;

    let animRaf = 0;
    let dustRaf = 0;
    let repeatTimer = 0;
    let initialDelayTimer = 0;
    let particles: MagicDustParticle[] = [];
    let isFlying = false;
    let hasTriggeredInitial = false;
    let isUnmounted = false;

    const REPEAT_INTERVAL_MS = 5000;

    const scheduleNextFlight = () => {
      window.clearTimeout(repeatTimer);
      if (isUnmounted) return;
      repeatTimer = window.setTimeout(() => {
        if (isUnmounted) return;
        if (document.hidden) {
          scheduleNextFlight();
          return;
        }
        launchFlight();
      }, REPEAT_INTERVAL_MS);
    };

    let canvasW = 0;
    let canvasH = 0;

    const syncCanvas = () => {
      if (!canvas || !ctx) return;
      canvasW = canvas.clientWidth || window.innerWidth;
      canvasH = canvas.clientHeight || 210;
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.5);
      canvas.width = Math.round(canvasW * dpr);
      canvas.height = Math.round(canvasH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnDust = (x: number, y: number, sleighW: number) => {
      const mobile = window.innerWidth < 640;
      const maxParticles = mobile ? 42 : 88;
      if (particles.length >= maxParticles) return;

      // Tail behind sleigh runners
      const tailX = x + sleighW * 0.14;
      const tailY = y + sleighW * 0.21;
      const burstCount = mobile ? 2 : 3;

      for (let i = 0; i < burstCount; i++) {
        const isGift = Math.random() < 0.08;
        const isStar = !isGift && Math.random() < 0.45;
        particles.push({
          x: tailX + (Math.random() - 0.5) * 28,
          y: tailY + (Math.random() - 0.5) * 18,
          vx: -0.6 - Math.random() * 1.4,
          vy: 0.4 + Math.random() * 1.5,
          size: isGift ? 6.5 : isStar ? 4 + Math.random() * 3.5 : 2 + Math.random() * 2.5,
          kind: isGift ? 'gift' : isStar ? 'star' : 'dust',
          color: MAGIC_COLORS[Math.floor(Math.random() * MAGIC_COLORS.length)],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.12,
          life: 0,
          maxLife: isGift ? 90 : 44 + Math.random() * 26,
        });
      }
    };

    const runDustLoop = () => {
      if (!canvas || !ctx) return;
      const tickDust = () => {
        ctx.clearRect(0, 0, canvasW, canvasH);

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life += 1;
          if (p.life >= p.maxLife) {
            particles.splice(i, 1);
            continue;
          }
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.kind === 'gift' ? 0.025 : 0.015;
          p.rot += p.vRot;

          const alpha = Math.max(0, 1 - p.life / p.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);

          if (p.kind === 'gift') {
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(-1, -p.size * 0.5, 2, p.size);
            ctx.fillRect(-p.size * 0.5, -1, p.size, 2);
          } else if (p.kind === 'star') {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            const r = p.size;
            ctx.moveTo(0, -r);
            ctx.lineTo(r * 0.32, -r * 0.32);
            ctx.lineTo(r, 0);
            ctx.lineTo(r * 0.32, r * 0.32);
            ctx.lineTo(0, r);
            ctx.lineTo(-r * 0.32, r * 0.32);
            ctx.lineTo(-r, 0);
            ctx.lineTo(-r * 0.32, -r * 0.32);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        if (isFlying || particles.length > 0) {
          dustRaf = window.requestAnimationFrame(tickDust);
        } else {
          ctx.clearRect(0, 0, canvasW, canvasH);
          dustRaf = 0;
        }
      };

      if (!dustRaf) {
        dustRaf = window.requestAnimationFrame(tickDust);
      }
    };

    const launchFlight = () => {
      const el = sleighRef.current;
      if (!el || isUnmounted) return;

      window.clearTimeout(repeatTimer);
      window.cancelAnimationFrame(animRaf);
      syncCanvas();
      isFlying = true;
      particles = [];
      setPassCount((c) => c + 1);
      setFlyState('flying');

      const vw = window.innerWidth;
      const mobile = vw < 640;
      const sleighW = mobile ? 200 : vw < 1024 ? 260 : 310;
      // Calm, steady glide speed across the homepage sky
      const durationMs = mobile ? 6000 : 7500;
      // Start right at the left edge so Rudolph enters smoothly within milliseconds
      const startX = -sleighW + 10;
      const endX = vw + 20;
      const baseY = mobile ? 22 : 30;
      const arcAmp = mobile ? 14 : 22;
      const t0 = performance.now();

      el.style.transform = `translate3d(${startX.toFixed(1)}px, ${baseY.toFixed(1)}px, 0) rotate(0deg)`;
      runDustLoop();

      const step = (now: number) => {
        if (isUnmounted) return;
        const p = Math.min(1, (now - t0) / durationMs);
        // Gentle constant-leaning glide so Santa stays smooth and easy to follow across center sky
        const softEase = p - 0.04 * Math.sin(p * Math.PI * 2);
        const currX = startX + (endX - startX) * softEase;
        const wave = Math.sin(p * Math.PI * 2.2) * arcAmp;
        const currY = baseY + wave;
        const slopeDeg = Math.cos(p * Math.PI * 2.2) * 4.5;

        el.style.transform = `translate3d(${currX.toFixed(1)}px, ${currY.toFixed(1)}px, 0) rotate(${slopeDeg.toFixed(2)}deg)`;
        spawnDust(currX, currY, sleighW);

        if (p < 1) {
          animRaf = window.requestAnimationFrame(step);
        } else {
          isFlying = false;
          setFlyState('done');
          scheduleNextFlight();
        }
      };

      animRaf = window.requestAnimationFrame(step);
    };

    startFlightRef.current = launchFlight;

    const triggerOnceAfterIntro = () => {
      if (hasTriggeredInitial || isUnmounted) return;
      hasTriggeredInitial = true;
      initialDelayTimer = window.setTimeout(() => {
        launchFlight();
      }, 240);
    };

    if (document.documentElement.classList.contains('edgelab-intro-complete')) {
      triggerOnceAfterIntro();
    } else {
      window.addEventListener('edgelab:intro-complete', triggerOnceAfterIntro, { once: true });
      window.addEventListener('edgelab:intro-reveal', triggerOnceAfterIntro, { once: true });
    }

    // Fallback in case intro completed right before listener attached
    const fallbackTimer = window.setTimeout(triggerOnceAfterIntro, 3750);

    const onReplay = () => launchFlight();
    window.addEventListener('edgelab:replay-santa', onReplay);
    window.addEventListener('resize', syncCanvas);

    return () => {
      isUnmounted = true;
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(initialDelayTimer);
      window.clearTimeout(repeatTimer);
      window.cancelAnimationFrame(animRaf);
      window.cancelAnimationFrame(dustRaf);
      window.removeEventListener('edgelab:intro-complete', triggerOnceAfterIntro);
      window.removeEventListener('edgelab:intro-reveal', triggerOnceAfterIntro);
      window.removeEventListener('edgelab:replay-santa', onReplay);
      window.removeEventListener('resize', syncCanvas);
    };
  }, []);

  return (
    <div
      data-santa-state={flyState}
      data-santa-pass={passCount}
      aria-label="Santa and reindeer flying across homepage"
      className="pointer-events-none fixed top-[66px] sm:top-[74px] left-0 right-0 h-[170px] sm:h-[210px] z-[48] overflow-hidden"
    >
      {/* Magic Stardust & Mini Gift Drop Canvas */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 w-full h-full" />

      {/* Gliding Santa Claus + 3 Reindeer Sleigh */}
      <div
        ref={sleighRef}
        className={`pointer-events-none absolute top-0 left-0 w-[200px] sm:w-[260px] lg:w-[310px] will-change-transform transition-opacity duration-200 ${
          flyState === 'flying' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <SantaSleighSVG />
      </div>
    </div>
  );
};
