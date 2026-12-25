'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
  layer: 0 | 1 | 2;
}

/**
 * Global GPU-lightweight Christmas Snowfall Backdrop
 *
 * Performance system design:
 *  - Pre-renders a soft radial snowflake sprite to an offscreen canvas once (no per-frame gradient allocs).
 *  - Adapts flake count by viewport (22 flakes on mobile, 56 on desktop; slightly enriched on `/` and `/pricing`).
 *  - Cursor wind repulsion on fine-pointer laptop/desktop (passive listener, zero React state updates).
 *  - Pauses completely on hidden tabs or `prefers-reduced-motion: reduce`.
 */
export const ChristmasSnowCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Pre-render soft radial glow sprite once
    const sprite = document.createElement('canvas');
    sprite.width = 24;
    sprite.height = 24;
    const sCtx = sprite.getContext('2d');
    if (sCtx) {
      const g = sCtx.createRadialGradient(12, 12, 1, 12, 12, 11);
      g.addColorStop(0, 'rgba(255, 255, 255, 1)');
      g.addColorStop(0.45, 'rgba(240, 250, 255, 0.78)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      sCtx.fillStyle = g;
      sCtx.fillRect(0, 0, 24, 24);
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.25 : 1.5);
    let isMobile = width < 768;

    const isHeavyHolidayPage = pathname === '/' || pathname === '/pricing';

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const targetCount = isMobile
      ? isHeavyHolidayPage
        ? 28
        : 18
      : isHeavyHolidayPage
        ? 64
        : 36;

    const createFlake = (randomY = false): Flake => {
      const layer = (Math.random() < 0.25 ? 2 : Math.random() < 0.65 ? 1 : 0) as 0 | 1 | 2;
      const baseR = layer === 2 ? 3.2 + Math.random() * 2.2 : layer === 1 ? 2.1 + Math.random() * 1.4 : 1.3 + Math.random() * 0.9;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12 - Math.random() * 40,
        r: baseR,
        vy: layer === 2 ? 1.15 + Math.random() * 0.55 : layer === 1 ? 0.72 + Math.random() * 0.42 : 0.42 + Math.random() * 0.25,
        vx: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
        alpha: layer === 2 ? 0.85 : layer === 1 ? 0.65 : 0.45,
        layer,
      };
    };

    const flakes: Flake[] = Array.from({ length: targetCount }, () => createFlake(true));

    // Gentle cursor wind repulsion on desktop
    const pointer = { x: -9999, y: -9999, active: false };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(2.2, (now - lastTime) / 16.667);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.018 * dt;
        f.x += (f.vx + Math.sin(f.phase) * 0.32) * dt;
        f.y += f.vy * dt;

        // Subtle cursor gust on desktop so flakes react cleanly around the pointer
        if (pointer.active && !isMobile) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 9216 && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const push = ((96 - dist) / 96) * 2.1 * dt;
            f.x += (dx / dist) * push;
            f.y += (dy / dist) * push * 0.4;
          }
        }

        if (f.y > height + 14) {
          f.y = -12;
          f.x = Math.random() * width;
        }
        if (f.x > width + 14) f.x = -12;
        else if (f.x < -14) f.x = width + 12;

        const drawSize = f.r * 2.4;
        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprite, f.x - drawSize * 0.5, f.y - drawSize * 0.5, drawSize, drawSize);
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [pathname]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[35] pointer-events-none"
      style={{ willChange: 'transform' }}
    />
  );
};
