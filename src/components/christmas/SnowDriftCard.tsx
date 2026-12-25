'use client';

import React, { useEffect, useRef } from 'react';

interface SnowDriftCardProps {
  children: React.ReactNode;
  className?: string;
  highlighted?: boolean;
}

interface Puff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
}

interface CardFlake {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
}

const SEGMENTS = 42;

/**
 * Interactive Christmas Snow-Drifted Pricing Card
 *
 * Physics & 60fps Architecture:
 *  - Soft snow settles onto BOTH the upper rim and lower base ledge of each pricing card.
 *  - Moving the mouse cursor (or swiping/tapping on mobile) across any card smoothly
 *    brushes away stuck snow along a continuous Bezier spline AND scatters tiny snow puffs
 *    in the direction of cursor motion — zero heavy pixel erasing, locked at 60fps.
 *  - `IntersectionObserver` pauses animation off-screen so multiple cards consume near-zero CPU.
 *  - `pointer-events-none` on the canvas layer preserves 100% clickability for all buttons/toggles inside.
 */
export const SnowDriftCard: React.FC<SnowDriftCardProps> = ({
  children,
  className = '',
  highlighted = false,
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Heightmap arrays (normalized 0..1 of max bank thickness)
  const topSnowRef = useRef<Float32Array>(new Float32Array(SEGMENTS));
  const botSnowRef = useRef<Float32Array>(new Float32Array(SEGMENTS));
  const topTargetRef = useRef<Float32Array>(new Float32Array(SEGMENTS));
  const botTargetRef = useRef<Float32Array>(new Float32Array(SEGMENTS));
  const puffsRef = useRef<Puff[]>([]);
  const lastPointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Seed rich, fluffy uneven drifted snow profiles along top & bottom ledges
    for (let i = 0; i < SEGMENTS; i++) {
      const edgeTaper = Math.sin((i / (SEGMENTS - 1)) * Math.PI);
      const ridgeTop =
        (0.68 + 0.28 * Math.sin(i * 0.42 + 0.6) + 0.14 * Math.cos(i * 0.85)) *
        (0.55 + 0.45 * edgeTaper);
      const ridgeBot =
        (0.58 + 0.30 * Math.cos(i * 0.48 + 1.0)) * (0.5 + 0.5 * edgeTaper);

      topTargetRef.current[i] = Math.min(1, Math.max(0.32, ridgeTop));
      botTargetRef.current[i] = Math.min(1, Math.max(0.28, ridgeBot));
      topSnowRef.current[i] = topTargetRef.current[i];
      botSnowRef.current[i] = botTargetRef.current[i];
    }

    let w = wrapper.clientWidth || 280;
    let h = wrapper.clientHeight || 420;
    let isMobile = window.innerWidth < 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
    let visible = true;

    const syncSize = () => {
      w = wrapper.clientWidth || 280;
      h = wrapper.clientHeight || 420;
      isMobile = window.innerWidth < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(wrapper);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(wrapper);

    // Local snow particles falling and sticking to this card's top/base snowbanks
    const flakeCount = isMobile ? 8 : 14;
    const localFlakes: CardFlake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.4 + Math.random() * 1.4,
      vy: 0.55 + Math.random() * 0.5,
      sway: Math.random() * Math.PI * 2,
    }));

    const drawSnowLedge = (
      heights: Float32Array,
      isTop: boolean,
      maxThickness: number
    ) => {
      const colW = w / (SEGMENTS - 1);
      ctx.save();
      // Keep drifted snow tucked softly inside rounded-3xl corners (24px)
      ctx.beginPath();
      const radius = 23;
      ctx.roundRect(0.5, 0.5, Math.max(10, w - 1), Math.max(10, h - 1), radius);
      ctx.clip();

      ctx.beginPath();
      if (isTop) {
        ctx.moveTo(0, 0);
        ctx.lineTo(w, 0);
        const rightH = Math.max(0, heights[SEGMENTS - 1] * maxThickness);
        ctx.lineTo(w, rightH);
        for (let i = SEGMENTS - 2; i >= 0; i--) {
          const xCurr = i * colW;
          const xNext = (i + 1) * colW;
          const yCurr = Math.max(0, heights[i] * maxThickness);
          const yNext = Math.max(0, heights[i + 1] * maxThickness);
          const cx = (xCurr + xNext) * 0.5;
          const cy = (yCurr + yNext) * 0.5;
          ctx.quadraticCurveTo(xNext, yNext, cx, cy);
        }
        ctx.lineTo(0, Math.max(0, heights[0] * maxThickness));
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, 0, 0, maxThickness + 2);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.62, 'rgba(244, 250, 255, 0.96)');
        grad.addColorStop(1, 'rgba(216, 236, 252, 0.82)');
        ctx.fillStyle = grad;
        ctx.fill();
      } else {
        ctx.moveTo(0, h);
        ctx.lineTo(w, h);
        const rightY = h - Math.max(0, heights[SEGMENTS - 1] * maxThickness);
        ctx.lineTo(w, rightY);
        for (let i = SEGMENTS - 2; i >= 0; i--) {
          const xCurr = i * colW;
          const xNext = (i + 1) * colW;
          const yCurr = h - Math.max(0, heights[i] * maxThickness);
          const yNext = h - Math.max(0, heights[i + 1] * maxThickness);
          const cx = (xCurr + xNext) * 0.5;
          const cy = (yCurr + yNext) * 0.5;
          ctx.quadraticCurveTo(xNext, yNext, cx, cy);
        }
        ctx.lineTo(0, h - Math.max(0, heights[0] * maxThickness));
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, h - maxThickness, 0, h);
        grad.addColorStop(0, 'rgba(222, 239, 253, 0.85)');
        grad.addColorStop(1, '#FFFFFF');
        ctx.fillStyle = grad;
        ctx.fill();
      }
      ctx.restore();
    };

    const drawStaticOnce = () => {
      ctx.clearRect(0, 0, w, h);
      drawSnowLedge(topSnowRef.current, true, highlighted ? 28 : 24);
      drawSnowLedge(botSnowRef.current, false, highlighted ? 16 : 14);
    };

    if (prefersReducedMotion) {
      drawStaticOnce();
      return () => {
        ro.disconnect();
        io.disconnect();
      };
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (!visible || document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(2, (now - lastTime) / 16.667);
      lastTime = now;

      ctx.clearRect(0, 0, w, h);

      const topMax = highlighted ? 28 : 24;
      const botMax = highlighted ? 16 : 14;

      // Very gentle slow accumulation so snow settles & regrows organically after sweeping
      const regenRate = 0.0014 * dt;
      for (let i = 0; i < SEGMENTS; i++) {
        if (topSnowRef.current[i] < topTargetRef.current[i]) {
          topSnowRef.current[i] = Math.min(topTargetRef.current[i], topSnowRef.current[i] + regenRate);
        }
        if (botSnowRef.current[i] < botTargetRef.current[i]) {
          botSnowRef.current[i] = Math.min(botTargetRef.current[i], botSnowRef.current[i] + regenRate);
        }
      }

      // Draw settled top and bottom snowdrifts
      drawSnowLedge(topSnowRef.current, true, topMax);
      drawSnowLedge(botSnowRef.current, false, botMax);

      // Update local falling snowflakes sticking to card ledges
      for (let i = 0; i < localFlakes.length; i++) {
        const f = localFlakes[i];
        f.sway += 0.025 * dt;
        f.x += Math.sin(f.sway) * 0.28 * dt;
        f.y += f.vy * dt;

        // Stick gently to top snow rim OR bottom base snow
        const segIdx = Math.max(0, Math.min(SEGMENTS - 1, Math.floor((f.x / Math.max(1, w)) * SEGMENTS)));
        if (f.y >= h - botSnowRef.current[segIdx] * botMax - 2) {
          botSnowRef.current[segIdx] = Math.min(1, botSnowRef.current[segIdx] + 0.025);
          f.y = -4;
          f.x = Math.random() * w;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = highlighted ? 'rgba(255, 255, 255, 0.55)' : 'rgba(182, 187, 217, 0.45)';
        ctx.fill();
      }

      // Update & draw brushed snow puff spray particles
      const puffs = puffsRef.current;
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          puffs.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.06 * dt; // light gravity
        p.vx *= 0.96;

        const alpha = (1 - p.life / p.maxLife) * 0.9;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [highlighted]);

  const brushSnowAt = (clientX: number, clientY: number) => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const w = rect.width || 1;
    const h = rect.height || 1;

    const prev = lastPointerRef.current;
    const dx = prev.active ? x - prev.x : 0;
    const dy = prev.active ? y - prev.y : -1;
    lastPointerRef.current = { x, y, active: true };

    const nearTop = y <= 92;
    const nearBottom = y >= h - 92;
    if (!nearTop && !nearBottom) return;

    const brushRadius = 68;
    const colW = w / (SEGMENTS - 1);
    let displaced = 0;

    for (let i = 0; i < SEGMENTS; i++) {
      const colX = i * colW;
      const dist = Math.abs(colX - x);
      if (dist <= brushRadius) {
        const falloff = 1 - dist / brushRadius;
        const smoothClear = falloff * falloff * 0.55;
        if (nearTop && topSnowRef.current[i] > 0.02) {
          const prevVal = topSnowRef.current[i];
          topSnowRef.current[i] = Math.max(0, prevVal - smoothClear);
          displaced += prevVal - topSnowRef.current[i];
        }
        if (nearBottom && botSnowRef.current[i] > 0.02) {
          const prevVal = botSnowRef.current[i];
          botSnowRef.current[i] = Math.max(0, prevVal - smoothClear);
          displaced += prevVal - botSnowRef.current[i];
        }
      }
    }

    // Spawn burst puffs only when snow was actually brushed away (keeps base fluid & capped)
    if (displaced > 0.08 && puffsRef.current.length < 36) {
      const puffCount = Math.min(5, Math.ceil(displaced * 3));
      for (let k = 0; k < puffCount; k++) {
        puffsRef.current.push({
          x: x + (Math.random() - 0.5) * 26,
          y: nearTop ? Math.min(20, y) : Math.max(h - 16, y),
          vx: Math.max(-4, Math.min(4, dx * 0.25 + (Math.random() - 0.5) * 2.4)),
          vy: nearTop
            ? -1.2 - Math.random() * 1.4 + dy * 0.1
            : -1.4 - Math.random() * 1.5,
          r: 1.5 + Math.random() * 1.8,
          life: 0,
          maxLife: 24 + Math.random() * 14,
        });
      }
    }
  };

  return (
    <div
      ref={wrapperRef}
      onPointerMove={(e) => brushSnowAt(e.clientX, e.clientY)}
      onPointerDown={(e) => brushSnowAt(e.clientX, e.clientY)}
      onPointerLeave={() => {
        lastPointerRef.current.active = false;
      }}
      onTouchMove={(e) => {
        const t = e.touches[0];
        if (t) brushSnowAt(t.clientX, t.clientY);
      }}
      className={`relative rounded-3xl ${className}`}
    >
      {children}

      {/* Non-blocking snow accumulation & cursor-wipe canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-20 rounded-3xl"
      />
    </div>
  );
};
