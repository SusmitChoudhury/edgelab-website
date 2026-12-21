'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

type IntroPhase = 'animating' | 'glass-loading' | 'revealing' | 'done';

const VIDEO_AUTOPLAY_TIMEOUT_MS = 1400;
const VIDEO_MAX_DURATION_MS = 3200;
const GLASS_LOADING_DURATION_MS = 950;
const REVEAL_DURATION_MS = 420;
const CURTAIN_FADE_MS = 360;

/**
 * EdgeLab Brand Intro & Liquid Glass Skeleton Loading System
 *
 * System Design (60fps GPU-composited, zero layout shift, non-blocking SEO):
 *  1. `animating`: Ultra-light 720p brand video (VP9 WebM ~30KB / H.264 MP4 ~41KB)
 *     on a seamless #FFFFFF canvas using mix-blend-multiply to prevent YUV edge seams.
 *     Automatically transitions on `ended`, early tail threshold, error, or slow-network fallback.
 *  2. `glass-loading`: After the animation ends, the white curtain dissolves to reveal
 *     a static-blur frosted Liquid Glass backdrop over the REAL rendered website beneath,
 *     paired with GPU-shimmered liquid glass skeleton wireframes and a crisp emerald
 *     progress emblem while the page finishes settling.
 *  3. `revealing`: Pure opacity + scale dissolve (never animating blur radius frame-by-frame)
 *     so even mobile GPUs stay locked at 60fps.
 *  4. `done`: Completely unmounted — zero lingering DOM, video decoder, or GPU blur layers.
 */
export const BrandIntroOverlay: React.FC = () => {
  const [phase, setPhase] = useState<IntroPhase>('animating');
  const [curtainVisible, setCurtainVisible] = useState(true);
  const [showSkip, setShowSkip] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef<IntroPhase>('animating');
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const videoStartedRef = useRef(false);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const startReveal = useCallback(() => {
    if (phaseRef.current === 'revealing' || phaseRef.current === 'done') return;
    phaseRef.current = 'revealing';
    clearScheduled();
    setCurtainVisible(false);
    setPhase('revealing');
    // Unlock page scrolling immediately as the veil lifts so interaction feels instant.
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';

    // Trigger GPU opacity + subtle scale exit on next animation frame.
    rafRef.current = window.requestAnimationFrame(() => {
      setIsExiting(true);
    });

    schedule(() => {
      phaseRef.current = 'done';
      setPhase('done');
      window.dispatchEvent(new CustomEvent('edgelab:intro-complete'));
    }, REVEAL_DURATION_MS + 30);
  }, [clearScheduled, schedule]);

  const enterGlassLoading = useCallback(() => {
    if (phaseRef.current !== 'animating') return;
    phaseRef.current = 'glass-loading';
    clearScheduled();
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(1)';
    }
    setPhase('glass-loading');

    // Smoothly fade the solid white animation curtain to unveil the blurred liquid glass skeleton.
    rafRef.current = window.requestAnimationFrame(() => {
      setCurtainVisible(false);
    });

    // Brief, tactile liquid-glass loading settle; waits for `document.readyState === 'complete'`
    // only briefly (capped so slow third-party resources never hold the user hostage).
    const minDoneAt = Date.now() + GLASS_LOADING_DURATION_MS;
    const hardCapAt = Date.now() + GLASS_LOADING_DURATION_MS + 550;

    const checkReadyAndExit = () => {
      if (phaseRef.current !== 'glass-loading') return;
      const now = Date.now();
      const pageReady = document.readyState === 'complete';
      if (now >= minDoneAt && (pageReady || now >= hardCapAt)) {
        startReveal();
      } else {
        schedule(checkReadyAndExit, 120);
      }
    };

    schedule(checkReadyAndExit, GLASS_LOADING_DURATION_MS);
  }, [clearScheduled, schedule, startReveal]);

  const skipIntro = useCallback(() => {
    if (phaseRef.current === 'revealing' || phaseRef.current === 'done') return;
    startReveal();
  }, [startReveal]);

  // Initial mount orchestration (respects reduced motion, locks scroll temporarily, guards playback)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      queueMicrotask(() => {
        phaseRef.current = 'done';
        setPhase('done');
        window.dispatchEvent(new CustomEvent('edgelab:intro-complete'));
      });
      return;
    }

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') skipIntro();
    };
    window.addEventListener('keydown', onKeyDown);

    // Reveal subtle Skip button shortly after playback begins.
    schedule(() => {
      if (phaseRef.current === 'animating' || phaseRef.current === 'glass-loading') {
        setShowSkip(true);
      }
    }, 350);

    // Fallback if video autoplay is blocked or stalls on slow networks.
    schedule(() => {
      if (phaseRef.current === 'animating' && !videoStartedRef.current) {
        setVideoFailed(true);
        schedule(() => enterGlassLoading(), 650);
      }
    }, VIDEO_AUTOPLAY_TIMEOUT_MS);

    // Absolute upper bound for Phase 1 so the overlay can never hang.
    schedule(() => {
      if (phaseRef.current === 'animating') {
        enterGlassLoading();
      }
    }, VIDEO_MAX_DURATION_MS);

    // Explicitly attempt muted inline autoplay for Safari / mobile Chrome reliability.
    const vid = videoRef.current;
    if (vid) {
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err: unknown) => {
          const name = err instanceof DOMException ? err.name : '';
          if (name === 'AbortError') return;
          if (phaseRef.current === 'animating' && !videoStartedRef.current) {
            setVideoFailed(true);
            schedule(() => enterGlassLoading(), 650);
          }
        });
      }
    }

    // Track video progress smoothly via rAF while animating.
    const tickProgress = () => {
      if (phaseRef.current !== 'animating') return;
      const v = videoRef.current;
      if (v && v.duration && Number.isFinite(v.duration) && v.currentTime > 0) {
        const ratio = Math.min(1, v.currentTime / v.duration);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${Math.max(0.05, ratio)})`;
        }
        // Hand off seamlessly right before the final blank frame settles.
        if (ratio >= 0.96) {
          enterGlassLoading();
          return;
        }
      }
      rafRef.current = window.requestAnimationFrame(tickProgress);
    };
    rafRef.current = window.requestAnimationFrame(tickProgress);

    return () => {
      clearScheduled();
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [clearScheduled, enterGlassLoading, schedule, skipIntro]);

  if (phase === 'done') return null;

  const showGlassStage = phase === 'glass-loading' || phase === 'revealing';

  return (
    <div
      aria-live="polite"
      aria-label="Loading EdgeLab"
      role="status"
      className="fixed inset-0 z-[99999] overflow-hidden select-none"
      style={{
        pointerEvents: phase === 'revealing' ? 'none' : 'auto',
      }}
    >
      {/* ═════════════════════════════════════════════════════════════════
          PHASE 2 & 3: Blurred Liquid Glass Skeleton Backdrop over Real Site
          (Static backdrop-filter for locked 60fps; animates only opacity/transform)
      ═════════════════════════════════════════════════════════════════ */}
      {showGlassStage && (
        <div
          aria-hidden="true"
          className="fixed inset-0 flex flex-col justify-between p-4 sm:p-6 lg:p-8"
          style={{
            background:
              'radial-gradient(circle at 18% 20%, rgba(59, 179, 113, 0.2), transparent 46%), radial-gradient(circle at 82% 76%, rgba(182, 187, 217, 0.22), transparent 48%), rgba(13, 15, 20, 0.34)',
            backdropFilter: 'blur(24px) saturate(155%)',
            WebkitBackdropFilter: 'blur(24px) saturate(155%)',
            opacity: isExiting ? 0 : 1,
            transform: isExiting ? 'scale(1.022) translate3d(0,0,0)' : 'scale(1) translate3d(0,0,0)',
            transition: `opacity ${REVEAL_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${REVEAL_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
            willChange: 'opacity, transform',
          }}
        >
          {/* Floating Liquid Glass Navbar Skeleton */}
          <div className="max-w-7xl w-full mx-auto">
            <div className="liquid-glass-skeleton liquid-glass-shimmer h-14 sm:h-16 rounded-2xl px-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-white/25" />
                <div className="h-3.5 w-24 rounded-full bg-white/25" />
              </div>
              <div className="hidden lg:flex items-center gap-5">
                <div className="h-2.5 w-14 rounded-full bg-white/20" />
                <div className="h-2.5 w-16 rounded-full bg-white/20" />
                <div className="h-2.5 w-12 rounded-full bg-white/20" />
                <div className="h-2.5 w-20 rounded-full bg-white/20" />
              </div>
              <div className="h-8 w-24 sm:w-32 rounded-full bg-white/25" />
            </div>
          </div>

          {/* Background Hero Liquid Glass Skeleton Mirror */}
          <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center my-auto py-8 opacity-75">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="liquid-glass-skeleton liquid-glass-shimmer h-7 w-52 rounded-full" />
              <div className="space-y-3">
                <div className="liquid-glass-skeleton liquid-glass-shimmer h-11 sm:h-14 w-[92%] rounded-2xl" />
                <div className="liquid-glass-skeleton liquid-glass-shimmer h-11 sm:h-14 w-[70%] rounded-2xl" />
              </div>
              <div className="space-y-2 pt-1">
                <div className="liquid-glass-skeleton liquid-glass-shimmer h-3.5 w-[86%] rounded-full" />
                <div className="liquid-glass-skeleton liquid-glass-shimmer h-3.5 w-[64%] rounded-full" />
              </div>
              <div className="liquid-glass-skeleton liquid-glass-shimmer h-24 rounded-2xl w-full" />
              <div className="flex items-center gap-3 pt-1">
                <div className="liquid-glass-skeleton liquid-glass-shimmer h-12 w-40 rounded-full" />
                <div className="liquid-glass-skeleton liquid-glass-shimmer h-12 w-32 rounded-full" />
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-6">
              <div className="liquid-glass-skeleton liquid-glass-shimmer aspect-[16/11] w-full rounded-[2.25rem]" />
            </div>
          </div>

          {/* Lower Card Row Liquid Glass Skeleton Peek */}
          <div className="max-w-7xl w-full mx-auto hidden sm:grid grid-cols-3 gap-4 opacity-55">
            <div className="liquid-glass-skeleton liquid-glass-shimmer h-16 rounded-2xl" />
            <div className="liquid-glass-skeleton liquid-glass-shimmer h-16 rounded-2xl" />
            <div className="liquid-glass-skeleton liquid-glass-shimmer h-16 rounded-2xl" />
          </div>

          {/* Centered Liquid Glass Brand Loading Capsule */}
          <div className="fixed inset-0 flex items-center justify-center p-6 pointer-events-none">
            <div
              className="liquid-glass-surface glass-card-breathe rounded-[2.25rem] px-9 py-7 sm:px-11 sm:py-9 flex flex-col items-center gap-4 min-w-[260px] sm:min-w-[300px]"
              style={{
                backdropFilter: 'blur(36px) saturate(185%)',
                WebkitBackdropFilter: 'blur(36px) saturate(185%)',
              }}
            >
              {/* Emerald Orbital Ring + Transparent New 'e' Mark */}
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-white/30" />
                <div className="glass-orbit-ring absolute inset-0 rounded-full border-2 border-transparent border-t-[#3BB371] border-r-[#7EE3AC]" />
                <div className="w-11 h-11 rounded-full bg-white/95 flex items-center justify-center shadow-[0_6px_22px_rgba(59,179,113,0.32)]">
                  <Image
                    src="/assets/brand/logo-mark.png"
                    alt="EdgeLab"
                    width={370}
                    height={436}
                    priority
                    className="h-7 w-auto object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 text-center">
                <div className="px-4 py-1.5 rounded-2xl bg-white/92 shadow-[0_6px_20px_rgba(12,18,14,0.16)] border border-white/80">
                  <Image
                    src="/assets/brand/logo-wordmark.png"
                    alt="edgeLab"
                    width={1072}
                    height={295}
                    priority
                    className="h-6 sm:h-7 w-auto object-contain block"
                  />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/95 font-medium drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
                  Preparing Experience
                </span>
              </div>

              {/* Liquid Emerald Progress Bar (GPU scaleX) */}
              <div className="w-48 h-1 rounded-full bg-white/25 overflow-hidden mt-0.5">
                <div className="intro-progress-fill h-full w-full rounded-full bg-gradient-to-r from-[#3BB371] via-[#8CF0B9] to-[#3BB371]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═════════════════════════════════════════════════════════════════
          PHASE 1: Crisp Seamless Brand Video Curtain (#FFFFFF)
      ═════════════════════════════════════════════════════════════════ */}
      <div
        className="fixed inset-0 bg-white flex flex-col items-center justify-center p-4"
        style={{
          opacity: curtainVisible ? 1 : 0,
          pointerEvents: curtainVisible ? 'auto' : 'none',
          transition: `opacity ${CURTAIN_FADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
          willChange: 'opacity',
        }}
      >
        {/* Seamless Video Container — mix-blend-multiply dissolves any 2-bit YUV white variance */}
        <div className="relative w-[min(90vw,780px)] aspect-video flex items-center justify-center bg-white">
          {!videoFailed ? (
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              poster="/assets/brand/edgelab-intro-poster.png"
              onLoadedData={() => {
                videoStartedRef.current = true;
              }}
              onPlaying={() => {
                videoStartedRef.current = true;
              }}
              onEnded={enterGlassLoading}
              onError={() => {
                setVideoFailed(true);
                schedule(() => enterGlassLoading(), 450);
              }}
              className="w-full h-full object-contain mix-blend-multiply"
              style={{ transform: 'translate3d(0,0,0)', willChange: 'transform, opacity' }}
            >
              <source src="/assets/brand/edgelab-intro.webm" type="video/webm" />
              <source src="/assets/brand/edgelab-intro.mp4" type="video/mp4" />
            </video>
          ) : (
            <div className="flex flex-col items-center gap-3 animate-pulse">
              <Image
                src="/assets/brand/logo-wordmark.png"
                alt="EdgeLab"
                width={1072}
                height={295}
                priority
                className="h-14 sm:h-20 w-auto object-contain"
              />
            </div>
          )}
        </div>

        {/* Minimal Emerald Hairline Progress Bar */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-36 sm:w-44 h-[2px] rounded-full bg-[#3BB371]/15 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-[#3BB371] origin-left rounded-full"
            style={{
              transform: 'scaleX(0.05)',
              willChange: 'transform',
            }}
          />
        </div>
      </div>

      {/* Subtle Skip Control (Keyboard ESC also supported) */}
      {showSkip && phase !== 'revealing' && (
        <button
          type="button"
          onClick={skipIntro}
          className={`fixed bottom-6 right-5 sm:right-8 z-[100000] px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] transition-all cursor-pointer ${
            curtainVisible
              ? 'bg-[#122311]/5 hover:bg-[#122311]/10 text-[#212413]/70 border border-[#212413]/12'
              : 'bg-white/16 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md'
          }`}
          aria-label="Skip intro animation"
        >
          Skip
        </button>
      )}
    </div>
  );
};
