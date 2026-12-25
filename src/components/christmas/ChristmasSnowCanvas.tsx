'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { getSnowCrystalSprites } from '@/lib/christmas/snowSprites';

interface CrystalFlake {
  x: number;
  y: number;
  size: number;
  vy: number;
  baseVx: number;
  windVx: number;
  windVy: number;
  phase: number;
  rot: number;
  rotSpeed: number;
  alpha: number;
  spriteIdx: number;
}

/**
 * Global GPU-Lightweight Realistic Snow Crystal Engine + Aerodynamic Cursor Wind Physics
 *
 * - Renders pre-baked rotating 6-arm hexagonal ice crystal sprites (`snowSprites.ts`).
 * - Tracks instantaneous pointer velocity `(mvx, mvy)` across the viewport: moving the cursor
 *   (especially fast sweeps) generates an aerodynamic gust that catches, spins, and throws nearby
 *   mid-air snow crystals away along the cursor trajectory.
 * - Mobile-optimized (`dpr <= 1.25`, lighter particle budget, touch-swipe gust impulse, paused when hidden).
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

    const sprites = getSnowCrystalSprites();
    if (!sprites.length) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
    const isHolidayShowcase = pathname === '/' || pathname === '/pricing';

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
      ? isHolidayShowcase
        ? 30
        : 18
      : isHolidayShowcase
        ? 68
        : 38;

    const createFlake = (randomY = false): CrystalFlake => {
      // 72% crisp faceted snow crystals (variants 0..2), 28% distant soft bokeh crystal (3)
      const isFar = Math.random() < 0.28;
      const spriteIdx = isFar ? 3 : Math.floor(Math.random() * 3);
      const size = isFar ? 7 + Math.random() * 5 : 10 + Math.random() * 11;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -18 - Math.random() * 48,
        size,
        vy: isFar ? 0.55 + Math.random() * 0.35 : 0.85 + Math.random() * 0.72,
        baseVx: (Math.random() - 0.5) * 0.32,
        windVx: 0,
        windVy: 0,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.024,
        alpha: isFar ? 0.42 + Math.random() * 0.22 : 0.72 + Math.random() * 0.26,
        spriteIdx,
      };
    };

    const flakes: CrystalFlake[] = Array.from({ length: targetCount }, () => createFlake(true));

    // Aerodynamic cursor velocity tracker (applied directly inside move handler -> zero missed fast whips!)
    const pointer = { x: -9999, y: -9999, lastT: 0, active: false };

    const injectWindGust = (cx: number, cy: number) => {
      const now = performance.now();
      if (!pointer.active || now - pointer.lastT > 120) {
        pointer.x = cx;
        pointer.y = cy;
        pointer.lastT = now;
        pointer.active = true;
        return;
      }

      const dxCursor = cx - pointer.x;
      const dyCursor = cy - pointer.y;
      pointer.x = cx;
      pointer.y = cy;
      pointer.lastT = now;

      const speed = Math.hypot(dxCursor, dyCursor);
      if (speed < 1.2) return;

      // Faster sweeps widen the air-wake cone and throw snow crystals forcefully
      const wakeRadius = Math.min(230, 88 + speed * 2.5);
      const wakeRadiusSq = wakeRadius * wakeRadius;
      const clampVx = Math.max(-34, Math.min(34, dxCursor));
      const clampVy = Math.max(-28, Math.min(28, dyCursor));

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const rx = f.x - cx;
        const ry = f.y - cy;
        const distSq = rx * rx + ry * ry;
        if (distSq < wakeRadiusSq) {
          const dist = Math.sqrt(distSq) || 1;
          const falloff = 1 - dist / wakeRadius;
          const strength = falloff * falloff;

          // Directional gust carry + bow-wave lateral scatter
          f.windVx += clampVx * 0.34 * strength + (rx / dist) * Math.min(7.5, speed * 0.24) * strength;
          f.windVy += clampVy * 0.25 * strength + (ry / dist) * Math.min(4.5, speed * 0.14) * strength;
          f.rotSpeed += (clampVx >= 0 ? 1 : -1) * 0.045 * strength * Math.min(3, speed * 0.08);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      injectWindGust(e.clientX, e.clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) injectWindGust(t.clientX, t.clientY);
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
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

      const drag = Math.pow(0.945, dt);
      const rotDrag = Math.pow(0.97, dt);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.019 * dt;
        f.rot += f.rotSpeed * dt;

        // Air resistance decays cursor wind impulses smoothly back to natural snow float
        f.windVx *= drag;
        f.windVy *= drag;
        // Clamp subtle natural spin floor
        if (Math.abs(f.rotSpeed) > 0.025) {
          f.rotSpeed *= rotDrag;
        }

        const sway = Math.sin(f.phase) * 0.36;
        f.x += (f.baseVx + sway + f.windVx) * dt;
        f.y += (f.vy + f.windVy) * dt;

        if (f.y > height + 22) {
          f.y = -20;
          f.x = Math.random() * width;
          f.windVx = 0;
          f.windVy = 0;
        } else if (f.y < -48) {
          f.y = height + 18;
        }
        if (f.x > width + 24) f.x = -20;
        else if (f.x < -24) f.x = width + 20;

        const sprite = sprites[f.spriteIdx];
        ctx.globalAlpha = f.alpha;

        if (f.spriteIdx === 3) {
          ctx.drawImage(sprite, f.x - f.size * 0.5, f.y - f.size * 0.5, f.size, f.size);
        } else {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.drawImage(sprite, -f.size * 0.5, -f.size * 0.5, f.size, f.size);
          ctx.restore();
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [pathname]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[45] pointer-events-none"
      style={{ willChange: 'transform' }}
    />
  );
};
