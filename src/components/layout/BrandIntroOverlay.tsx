'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

type IntroPhase = 'animating' | 'revealing' | 'done';

const VIDEO_AUTOPLAY_TIMEOUT_MS = 1400;
const VIDEO_MAX_DURATION_MS = 3200;
const REVEAL_DURATION_MS = 560;

/**
 * EdgeLab Full-Screen Brand Intro Reveal
 *
 * - Zero loading screen, spinner, or skeleton boxes.
 * - Full-screen `100vw × 100dvh` edge-to-edge playback on both mobile
 *   (dedicated 9:16 portrait stream `edgelab-intro-mobile.*`) and laptop/desktop
 *   (16:9 widescreen stream `edgelab-intro.*`), downloading only the matching stream.
 * - Seamless `#FFFFFF` surface (`mix-blend-multiply`) hands off directly into
 *   the live rendered site (`opacity` + subtle scale-out GPU composite) with an
 *   emerald sheen sweep echoing the animation's signature diagonal wipe.
 */
export const BrandIntroOverlay: React.FC = () => {
  const [phase, setPhase] = useState<IntroPhase>('animating');
  const [isPortrait, setIsPortrait] = useState<boolean | null>(null);
  const [showSkip, setShowSkip] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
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
    if (phaseRef.current !== 'animating') return;
    phaseRef.current = 'revealing';
    clearScheduled();
    setPhase('revealing');

    // Release scroll lock as soon as the site begins unveiling.
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    document.documentElement.classList.add('edgelab-intro-revealing');
    window.dispatchEvent(new CustomEvent('edgelab:intro-reveal'));

    rafRef.current = window.requestAnimationFrame(() => {
      setIsExiting(true);
    });

    schedule(() => {
      phaseRef.current = 'done';
      setPhase('done');
      document.documentElement.classList.remove('edgelab-intro-revealing');
      document.documentElement.classList.add('edgelab-intro-complete');
      window.dispatchEvent(new CustomEvent('edgelab:intro-complete'));
    }, REVEAL_DURATION_MS + 30);
  }, [clearScheduled, schedule]);

  // Determine exact viewport orientation before mounting video sources so only 1 cut downloads.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      queueMicrotask(() => {
        phaseRef.current = 'done';
        setPhase('done');
        document.documentElement.classList.add('edgelab-intro-complete');
        window.dispatchEvent(new CustomEvent('edgelab:intro-complete'));
      });
      return;
    }

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    queueMicrotask(() => {
      if (phaseRef.current === 'done') return;
      setIsPortrait(window.innerHeight > window.innerWidth);
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') startReveal();
    };
    window.addEventListener('keydown', onKeyDown);

    schedule(() => {
      if (phaseRef.current === 'animating') setShowSkip(true);
    }, 450);

    schedule(() => {
      if (phaseRef.current === 'animating' && !videoStartedRef.current) {
        setVideoFailed(true);
        schedule(() => startReveal(), 550);
      }
    }, VIDEO_AUTOPLAY_TIMEOUT_MS);

    schedule(() => {
      if (phaseRef.current === 'animating') startReveal();
    }, VIDEO_MAX_DURATION_MS);

    return () => {
      clearScheduled();
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.classList.remove('edgelab-intro-revealing');
    };
  }, [clearScheduled, schedule, startReveal]);

  // Start playback and track tail-wipe handoff once the orientation-specific video mounts.
  useEffect(() => {
    if (isPortrait === null || videoFailed || phase !== 'animating') return;
    const vid = videoRef.current;
    if (!vid) return;

    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err: unknown) => {
        const name = err instanceof DOMException ? err.name : '';
        if (name === 'AbortError') return;
        if (phaseRef.current === 'animating' && !videoStartedRef.current) {
          setVideoFailed(true);
          schedule(() => startReveal(), 550);
        }
      });
    }

    let watchRaf = 0;
    const watchTail = () => {
      if (phaseRef.current !== 'animating') return;
      const v = videoRef.current;
      if (v && v.duration && Number.isFinite(v.duration) && v.currentTime > 0) {
        // Begin seamless dissolve right as the last letter sweeps off the white canvas (~92%)
        if (v.currentTime / v.duration >= 0.92) {
          startReveal();
          return;
        }
      }
      watchRaf = window.requestAnimationFrame(watchTail);
    };
    watchRaf = window.requestAnimationFrame(watchTail);

    return () => {
      window.cancelAnimationFrame(watchRaf);
    };
  }, [isPortrait, videoFailed, phase, schedule, startReveal]);

  if (phase === 'done') return null;

  const webmSrc = isPortrait
    ? '/assets/brand/edgelab-intro-mobile.webm'
    : '/assets/brand/edgelab-intro.webm';
  const mp4Src = isPortrait
    ? '/assets/brand/edgelab-intro-mobile.mp4'
    : '/assets/brand/edgelab-intro.mp4';

  return (
    <div
      aria-live="polite"
      aria-label="EdgeLab Brand Intro"
      role="status"
      className="fixed inset-0 w-screen h-[100dvh] z-[99999] overflow-hidden select-none"
      style={{
        pointerEvents: phase === 'revealing' ? 'none' : 'auto',
      }}
    >
      {/* Full-Screen Viewport Animation Stage — Zero Boxes, Zero Loading State */}
      <div
        className="fixed inset-0 w-screen h-[100dvh] bg-white overflow-hidden"
        style={{
          opacity: isExiting ? 0 : 1,
          transform: isExiting
            ? 'scale(1.035) translate3d(0, -1.5%, 0)'
            : 'scale(1) translate3d(0, 0, 0)',
          transition: `opacity ${REVEAL_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${REVEAL_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
          willChange: 'opacity, transform',
        }}
      >
        {isPortrait !== null && !videoFailed && (
          <video
            key={isPortrait ? 'mobile-intro' : 'desktop-intro'}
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
            onEnded={startReveal}
            onError={() => {
              setVideoFailed(true);
              schedule(() => startReveal(), 450);
            }}
            className="w-full h-full object-cover object-center block mix-blend-multiply"
            style={{ transform: 'translate3d(0,0,0)', willChange: 'transform' }}
          >
            <source src={webmSrc} type="video/webm" />
            <source src={mp4Src} type="video/mp4" />
          </video>
        )}

        {videoFailed && (
          <div className="w-full h-full flex items-center justify-center p-8 bg-white">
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

      {/* Synchronized Emerald Sheen Sweep linking the intro wipe to the dark obsidian Hero */}
      {phase === 'revealing' && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none intro-exit-sheen"
        />
      )}

      {/* Discreet Corner Skip Pill */}
      {showSkip && phase === 'animating' && (
        <button
          type="button"
          onClick={startReveal}
          className="fixed bottom-6 right-5 sm:right-8 z-[100000] px-3.5 py-1.5 rounded-full bg-[#122311]/5 hover:bg-[#122311]/10 text-[#212413]/75 border border-[#212413]/12 text-[11px] font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer"
          aria-label="Skip intro animation"
        >
          Skip
        </button>
      )}
    </div>
  );
};
