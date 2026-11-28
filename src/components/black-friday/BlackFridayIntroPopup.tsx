'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { ArrowRight, Play, RotateCcw, X } from 'lucide-react';
import { useBlackFriday } from '@/context/BlackFridayContext';
import { BLACK_FRIDAY_SALE } from '@/config/currency';

export const BlackFridayIntroPopup: React.FC = () => {
  const { isIntroOpen, closeIntro } = useBlackFriday();
  const router = useRouter();
  const pathname = usePathname();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [isClosing, setIsClosing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const triggerSmoothClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      closeIntro();
      setIsClosing(false);
      setProgress(0);
    }, 450);
  }, [closeIntro, isClosing]);

  // Lock page scroll while the intro film is open
  useEffect(() => {
    if (!isIntroOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggerSmoothClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isIntroOpen, triggerSmoothClose]);

  // Autoplay video from start whenever popup opens
  useEffect(() => {
    if (!isIntroOpen) return;

    const videoEl = videoRef.current;
    if (!videoEl) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    videoEl.currentTime = 0;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setNeedsManualPlay(true);
      });
    }
  }, [isIntroOpen]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  if (!isIntroOpen || !BLACK_FRIDAY_SALE.isActive) return null;

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setProgress(Math.min(100, (v.currentTime / v.duration) * 100));
  };

  const handleEnded = () => {
    setProgress(100);
    // Brief editorial pause on the end card before blurring away into the main site
    closeTimeoutRef.current = setTimeout(() => {
      triggerSmoothClose();
    }, 650);
  };

  const handleManualPlay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play()
      .then(() => setNeedsManualPlay(false))
      .catch(() => setVideoFailed(true));
  };

  const handleReplay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setIsClosing(false);
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  const handleClaimPricing = () => {
    triggerSmoothClose();
    if (pathname === '/') {
      setTimeout(() => {
        const el = document.getElementById('pricing');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 480);
    } else {
      router.push('/pricing');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="EdgeLab Longest Black Friday Sale Animation"
      className={`fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-6 md:p-8 transition-all duration-500 ${
        isClosing
          ? 'opacity-0 backdrop-blur-none bg-[#161513]/0 pointer-events-none'
          : 'opacity-100 backdrop-blur-2xl bg-[#161513]/65'
      }`}
    >
      {/* Tactile Editorial Print-Shop Modal Card (Warm Paper & Litho Ink — Zero Neon) */}
      <div
        className={`relative w-full max-w-5xl bg-[#F3EDE0] text-[#161513] border-2 border-[#161513] shadow-[10px_10px_0px_#161513] sm:shadow-[14px_14px_0px_#161513] overflow-hidden transition-all duration-500 ${
          isClosing ? 'scale-[0.97] translate-y-3 opacity-0' : 'scale-100 translate-y-0 opacity-100'
        }`}
      >
        {/* Top Registration Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-[#F3EDE0] border-b-2 border-[#161513]">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center px-2.5 py-1 bg-[#C43E26] text-[#F3EDE0] font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0">
              30% OFF · TILL 2 DEC
            </span>
            <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wide text-[#161513]">
              Longest Black Friday Sale
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReplay}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#161513] bg-white hover:bg-[#EFE0BA] text-[#161513] font-mono text-[11px] font-bold transition-colors cursor-pointer"
              aria-label="Replay animation"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={triggerSmoothClose}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 bg-[#161513] hover:bg-[#2A361B] text-[#F3EDE0] font-mono text-[11px] sm:text-xs font-bold transition-colors cursor-pointer"
              aria-label="Skip intro and open main website"
            >
              <span>Open Website</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 16:9 Animation Film Stage */}
        <div className="relative w-full aspect-video bg-[#F3EDE0] overflow-hidden">
          {!videoFailed ? (
            <video
              ref={videoRef}
              src="/videos/black-friday-sale.mp4"
              poster="/videos/black-friday-poster.png"
              autoPlay
              muted
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleEnded}
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover block"
            />
          ) : (
            /* Tactile fallback poster if video fails to decode */
            <div className="w-full h-full flex flex-col justify-between p-6 sm:p-12 bg-[#F3EDE0] text-[#161513]">
              <div className="flex items-center justify-between font-mono text-xs sm:text-sm font-bold border-b-2 border-[#161513] pb-3">
                <span>EDGELAB STUDIO PRESS</span>
                <span className="bg-[#C43E26] text-[#F3EDE0] px-2.5 py-0.5">28 NOV – 02 DEC</span>
              </div>
              <div className="my-auto space-y-3">
                <div className="font-mono text-xs sm:text-sm font-bold text-[#C43E26] uppercase tracking-widest">
                  Longest Black Friday Sale · Till 2 December
                </div>
                <h2 className="text-3xl sm:text-6xl font-serif font-bold text-[#161513] leading-none">
                  All Plans 30% OFF
                </h2>
                <p className="font-mono text-xs sm:text-base font-bold text-[#2A361B]">
                  *Additional cost included · Running costs reduced 30% too
                </p>
              </div>
              <div className="font-mono text-xs font-bold border-t-2 border-[#161513] pt-3 flex justify-between">
                <span>Starter $279.30 · Business Plus $629.30</span>
                <span>EdgeCare $1,049.30 · Ultimate $1,749.30</span>
              </div>
            </div>
          )}

          {/* Manual Play Overlay if browser blocks autoplay */}
          {needsManualPlay && !videoFailed && (
            <div className="absolute inset-0 bg-[#161513]/45 flex items-center justify-center">
              <button
                type="button"
                onClick={handleManualPlay}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C43E26] hover:bg-[#a9331e] text-[#F3EDE0] border-2 border-[#161513] shadow-[5px_5px_0px_#161513] font-mono text-xs sm:text-sm font-bold uppercase tracking-wider cursor-pointer transition-transform active:translate-y-0.5"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play Sale Animation</span>
              </button>
            </div>
          )}
        </div>

        {/* Crisp Vermilion Progress Line */}
        <div className="w-full h-1.5 bg-[#D9D0C1] overflow-hidden">
          <div
            className="h-full bg-[#C43E26] transition-[width] duration-150 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Bottom Editorial Action Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#F3EDE0] border-t border-[#161513]">
          <div className="space-y-0.5">
            <div className="font-mono text-[11px] sm:text-xs font-bold text-[#161513]">
              ALL PLANS AT <span className="text-[#C43E26]">30% OFF</span> · TILL 2 DECEMBER
            </div>
            <div className="font-mono text-[10px] sm:text-[11px] text-[#2A361B] font-semibold">
              {BLACK_FRIDAY_SALE.additionalCostNote} — main website opens automatically after animation
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={triggerSmoothClose}
              className="px-3.5 py-2 border border-[#161513] bg-white hover:bg-[#EFE0BA] text-[#161513] font-mono text-[11px] font-bold transition-colors cursor-pointer"
            >
              Enter Site
            </button>
            <button
              type="button"
              onClick={handleClaimPricing}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C43E26] hover:bg-[#a8321c] text-[#F3EDE0] border border-[#161513] shadow-[3px_3px_0px_#161513] font-mono text-[11px] sm:text-xs font-bold transition-all active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
            >
              <span>See 30% Off Plans</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
