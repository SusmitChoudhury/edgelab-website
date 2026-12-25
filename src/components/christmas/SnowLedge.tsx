'use client';

import React, { useEffect, useRef } from 'react';
import { getSnowCrystalSprites } from '@/lib/christmas/snowSprites';

export interface SnowLedgeProps {
  /** Height of the snow mound piling UP ABOVE the top border line (in px) */
  peakHeight?: number;
  /** Horizontal inset so snow stops cleanly inside rounded card/pill corners */
  insetPx?: number;
  /** Density / depth flavor */
  variant?: 'card' | 'banner' | 'pill';
  /** Extra slight glow tint on highlighted cards */
  highlighted?: boolean;
}

interface ScatteredCrystal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  spriteIdx: number;
  life: number;
  maxLife: number;
}

const SEGMENTS = 56;
const SKY_PAD = 64; // px above the snow base where scattered crystals fly upward freely
const BORDER_LIP = 3.5; // crisp seated overhang resting directly over the border line

/**
 * Top-Border Accumulated Snow Ledge + Cursor Carving & Spray Physics
 *
 * Placement rule: Sits ABOVE (`top: -64px` sky zone, baseline at element's top border `y = 0`)
 * NEVER underneath the border line — looking like real drifted snow piled atop roofs, cards, and tabs.
 *
 * Interactive physics:
 *  - Tracks window cursor velocity `(dx, dy)` smoothly when hovering near the element's top edge.
 *  - Moving the cursor carves grooves into the stuck snow mound, plows displaced side ridges, and
 *    launches rotating 6-arm snow crystals upward and outward in the cursor velocity direction.
 *  - Re-accumulates gradually over time so visitors can carve & sweep repeatedly at locked 60fps.
 */
export const SnowLedge: React.FC<SnowLedgeProps> = ({
  peakHeight = 16,
  insetPx = 12,
  variant = 'card',
  highlighted = false,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const heightsRef = useRef<Float32Array>(new Float32Array(SEGMENTS));
  const targetsRef = useRef<Float32Array>(new Float32Array(SEGMENTS));
  const cooldownsRef = useRef<Float32Array>(new Float32Array(SEGMENTS));
  const sprayRef = useRef<ScatteredCrystal[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const sprites = getSnowCrystalSprites();

    // Seed organic uneven drifted snow profile peaking above the top border
    const seed = Math.random() * 6.28;
    for (let i = 0; i < SEGMENTS; i++) {
      const t = i / (SEGMENTS - 1);
      const shoulderTaper = Math.pow(Math.sin(t * Math.PI), 0.55);
      const dune =
        0.64 +
        0.24 * Math.sin(t * Math.PI * 3.1 + seed) +
        0.12 * Math.cos(t * Math.PI * 6.4 + seed * 0.7);
      const val = Math.min(1.12, Math.max(0.14, dune * shoulderTaper));
      targetsRef.current[i] = val;
      heightsRef.current[i] = val;
    }

    let w = host.clientWidth || 260;
    const totalH = SKY_PAD + BORDER_LIP + 4;
    let isMobile = window.innerWidth < 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
    let visible = true;

    const syncSize = () => {
      w = host.clientWidth || 260;
      isMobile = window.innerWidth < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(totalH * dpr);
      canvas.style.height = `${totalH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(host);

    // Cursor plowing & wind state across this snow ledge
    const pointer = { x: 0, y: 0, lastT: 0, active: false };

    const handleMove = (clientX: number, clientY: number) => {
      if (!visible) return;
      const rect = host.getBoundingClientRect();
      // Check if cursor is in or skimming right across the above-border snow mound!
      const inX = clientX >= rect.left - 18 && clientX <= rect.right + 18;
      const relY = clientY - rect.top; // 0 = exact card/div top border line; negative = above border
      const inSnowBand = relY >= -peakHeight - 28 && relY <= (variant === 'pill' ? 30 : 28);

      const now = performance.now();
      const dx = pointer.active && now - pointer.lastT < 110 ? clientX - pointer.x : 0;
      const dy = pointer.active && now - pointer.lastT < 110 ? clientY - pointer.y : -1;
      pointer.x = clientX;
      pointer.y = clientY;
      pointer.lastT = now;
      pointer.active = true;

      if (!inX || !inSnowBand) return;

      const localX = clientX - rect.left;
      const speed = Math.hypot(dx, dy);
      const brushRadius = variant === 'pill' ? 34 : Math.min(72, 46 + speed * 0.7);
      const colW = w / (SEGMENTS - 1);
      const hArr = heightsRef.current;
      const cdArr = cooldownsRef.current;

      let carvedTotal = 0;

      for (let i = 0; i < SEGMENTS; i++) {
        const colX = i * colW;
        const dist = colX - localX;
        const absDist = Math.abs(dist);
        if (absDist <= brushRadius) {
          const falloff = 1 - absDist / brushRadius;
          const power = falloff * Math.min(0.98, 0.68 + speed * 0.032);
          const before = hArr[i];
          const rawNext = Math.max(0, before * (1 - power));
          const after = rawNext < 0.06 ? 0 : rawNext;
          const cleared = before - after;
          hArr[i] = after;
          carvedTotal += cleared;

          if (cleared > 0.02) {
            cdArr[i] = now + 4500;
          }

          // Push displaced snow slightly outside the cleared brush swath into realistic side ridges
          if (cleared > 0.04 && absDist > brushRadius * 0.25) {
            const pushStep = dx >= 0 ? 3 : -3;
            const pushIdx = Math.max(0, Math.min(SEGMENTS - 1, i + pushStep));
            if (Math.abs(pushIdx * colW - localX) > brushRadius * 0.85) {
              hArr[pushIdx] = Math.min(1.36, hArr[pushIdx] + cleared * 0.16);
            }
          }
        }
      }

      // Throw genuine crystal snow sprays into the air scaled by cursor swipe speed
      if (carvedTotal > 0.04 && sprayRef.current.length < (isMobile ? 20 : 42)) {
        const count = Math.min(isMobile ? 4 : 8, Math.max(1, Math.ceil(carvedTotal * (1.8 + speed * 0.08))));
        const baseY = SKY_PAD - peakHeight * 0.45;
        for (let k = 0; k < count; k++) {
          const dirPushX = Math.max(-9, Math.min(9, dx * 0.28 + (Math.random() - 0.5) * 3.8));
          const liftY = -Math.min(7.5, 1.8 + speed * 0.14 + Math.random() * 2.2);
          sprayRef.current.push({
            x: localX + (Math.random() - 0.5) * 28,
            y: baseY + (Math.random() - 0.5) * 8,
            vx: dirPushX,
            vy: liftY,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.24,
            size: Math.random() < 0.45 ? 10 + Math.random() * 7 : 4.5 + Math.random() * 3.5,
            spriteIdx: Math.random() < 0.55 ? Math.floor(Math.random() * 3) : 3,
            life: 0,
            maxLife: 24 + Math.random() * 18,
          });
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) handleMove(t.clientX, t.clientY);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const drawRooftopSnow = () => {
      const hArr = heightsRef.current;
      const colW = w / (SEGMENTS - 1);
      const baseLine = SKY_PAD; // exact top border coordinate of parent container!

      // Group into contiguous non-empty snow runs so brushed gaps leave 100% clean bare border!
      const spans: Array<[number, number]> = [];
      let runStart = -1;
      for (let i = 0; i < SEGMENTS; i++) {
        if (hArr[i] > 0.035) {
          if (runStart === -1) runStart = i;
        } else if (runStart !== -1) {
          spans.push([runStart, i - 1]);
          runStart = -1;
        }
      }
      if (runStart !== -1) spans.push([runStart, SEGMENTS - 1]);

      if (spans.length === 0) return;

      const grad = ctx.createLinearGradient(0, baseLine - peakHeight * 1.15, 0, baseLine + BORDER_LIP);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.6, highlighted ? '#F3F9FF' : '#EDF6FE');
      grad.addColorStop(1, '#CFE5F7');

      for (const [startIdx, endIdx] of spans) {
        const leftX = Math.max(0, (startIdx - 0.35) * colW);
        const rightX = Math.min(w, (endIdx + 0.35) * colW);

        ctx.beginPath();
        ctx.moveTo(leftX, baseLine + 1);

        // Smooth sculpted upper drift crest ABOVE baseLine
        for (let i = startIdx; i <= endIdx; i++) {
          const xCurr = i * colW;
          const yCurr = baseLine - hArr[i] * peakHeight;
          if (i === startIdx) {
            ctx.lineTo(xCurr, yCurr);
          } else {
            const xPrev = (i - 1) * colW;
            const yPrev = baseLine - hArr[i - 1] * peakHeight;
            ctx.quadraticCurveTo(xPrev, yPrev, (xPrev + xCurr) * 0.5, (yPrev + yCurr) * 0.5);
          }
        }
        ctx.lineTo(endIdx * colW, baseLine - hArr[endIdx] * peakHeight);
        ctx.lineTo(rightX, baseLine + 1.5);

        // Seated front lip resting directly over the card/pill border
        for (let i = endIdx; i >= startIdx; i--) {
          const xCurr = i * colW;
          const lipDepth = Math.min(BORDER_LIP, 1.2 + hArr[i] * 2.2 + Math.sin(i * 0.85 + seed) * 0.8);
          const yLip = baseLine + lipDepth;
          if (i === endIdx) {
            ctx.lineTo(xCurr, yLip);
          } else {
            const xNext = (i + 1) * colW;
            const nextLip = Math.min(BORDER_LIP, 1.2 + hArr[i + 1] * 2.2 + Math.sin((i + 1) * 0.85 + seed) * 0.8);
            ctx.quadraticCurveTo(xNext, baseLine + nextLip, (xCurr + xNext) * 0.5, (yLip + baseLine + nextLip) * 0.5);
          }
        }
        ctx.closePath();

        ctx.save();
        ctx.shadowColor = 'rgba(0, 14, 10, 0.36)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 2;
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();

        // Crisp upper crest highlight only over existing snow runs (zero stroke in brushed gaps)
        ctx.beginPath();
        for (let i = startIdx; i <= endIdx; i++) {
          const xCurr = i * colW;
          const yCurr = baseLine - hArr[i] * peakHeight;
          if (i === startIdx) ctx.moveTo(xCurr, yCurr);
          else {
            const xPrev = (i - 1) * colW;
            const yPrev = baseLine - hArr[i - 1] * peakHeight;
            ctx.quadraticCurveTo(xPrev, yPrev, (xPrev + xCurr) * 0.5, (yPrev + yCurr) * 0.5);
          }
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    };

    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, w, totalH);
      drawRooftopSnow();
      return () => {
        ro.disconnect();
        io.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('touchmove', onTouchMove);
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

      ctx.clearRect(0, 0, w, totalH);

      // Slow natural snow re-accumulation after cursor brushing cooldown expires
      const regenRate = 0.0014 * dt;
      const hArr = heightsRef.current;
      const tArr = targetsRef.current;
      const cdArr = cooldownsRef.current;
      for (let i = 0; i < SEGMENTS; i++) {
        if (hArr[i] < tArr[i]) {
          if (now >= cdArr[i]) {
            hArr[i] = Math.min(tArr[i], hArr[i] + regenRate);
          }
        } else if (hArr[i] > tArr[i]) {
          // Settled side-plowed mounds gently relax back over time
          hArr[i] = Math.max(tArr[i], hArr[i] - regenRate * 0.65);
        }
      }

      drawRooftopSnow();

      // Update & draw flying brushed snow crystals arcing in sky space above the border
      const sprays = sprayRef.current;
      const airDrag = Math.pow(0.955, dt);
      for (let i = sprays.length - 1; i >= 0; i--) {
        const p = sprays[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          sprays.splice(i, 1);
          continue;
        }
        p.vx *= airDrag;
        p.vy += 0.16 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;

        const alpha = Math.max(0, 1 - p.life / p.maxLife) * 0.95;
        ctx.globalAlpha = alpha;
        const sp = sprites[p.spriteIdx];
        if (sp) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.drawImage(sp, -p.size * 0.5, -p.size * 0.5, p.size, p.size);
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [peakHeight, variant, highlighted]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 overflow-visible z-30"
      style={{
        left: `${insetPx}px`,
        right: `${insetPx}px`,
        height: '1px',
      }}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute left-0 right-0 w-full block"
        style={{
          top: `-${SKY_PAD}px`,
        }}
      />
    </div>
  );
};
