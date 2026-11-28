'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageSquare, CheckCircle2, Play, Tag } from 'lucide-react';
import { getWhatsAppUrl, CONTACT } from '@/config/site';
import { useCurrency } from '@/context/CurrencyContext';
import { useBlackFriday } from '@/context/BlackFridayContext';

export const Hero: React.FC = () => {
  const { pricingTiers, blackFridaySale, blackFridayRunningCost } = useCurrency();
  const { openIntro } = useBlackFriday();

  const businessPlus = pricingTiers.find((t) => t.id === 'business-plus');
  const starter = pricingTiers.find((t) => t.id === 'starter');

  return (
    <section className="relative pt-32 pb-16 md:pt-44 md:pb-28 bg-[#0D0F14] text-white overflow-hidden">
      {/* ── Subtle Warm Ambient Lighting (No Neon) ── */}
      <div
        className="absolute top-12 left-10 w-[500px] h-[400px] bg-[#B6BBD9]/10 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-1/4 w-[550px] h-[450px] bg-[#AD8820]/12 rounded-full blur-[160px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#444F24]/15 rounded-full blur-[180px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

          {/* ── Left Column: Headline, Copy, Black Friday Poster Card & CTAs (6 cols) ── */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">

            {/* Top Brand Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-[#B6BBD9]/30 text-[11px] sm:text-xs font-mono text-[#B6BBD9] shadow-xs max-w-full truncate">
              <span className="w-2 h-2 rounded-full bg-[#AD8820] animate-pulse shrink-0" />
              <span className="truncate">DIGITAL AGENCY &bull; WEB &bull; MEDIA &bull; MARKETING</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-white tracking-tight leading-[1.12] sm:leading-[1.08]">
              Build Your Digital Presence.{' '}
              <span className="italic font-light text-[#B6BBD9]">
                Grow Your Business.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-sm sm:text-lg text-[#B6BBD9]/90 leading-relaxed font-light">
              Websites, content creation and performance marketing designed to help your business get noticed and turn attention into real customer enquiries.
            </p>

            {/* ── Human-Crafted Editorial Black Friday Poster Card (Warm Newsprint & Vermilion Stamp) ── */}
            {blackFridaySale.isActive && (
              <div className="relative p-4 sm:p-5 bg-[#F3EDE0] text-[#161513] border-2 border-[#161513] shadow-[7px_7px_0px_#C43E26] transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#161513]">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#C43E26] text-[#F3EDE0] text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase">
                      <Tag className="w-3 h-3" />
                      <span>30% OFF ALL PLANS</span>
                    </span>
                    <span className="text-[11px] font-mono font-bold text-[#2A361B] uppercase">
                      {blackFridaySale.validUntilLabel}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#161513] bg-[#EFE0BA] px-2 py-0.5 border border-[#161513]/30">
                    {blackFridaySale.dateRangeLabel}
                  </span>
                </div>

                <div className="space-y-1.5 mb-3">
                  <div className="text-lg sm:text-xl font-serif font-bold text-[#161513] leading-snug">
                    Longest Black Friday Sale — <span className="italic text-[#C43E26]">Till 2 December</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#161513]/85 font-sans leading-snug">
                    Starter from <span className="line-through text-[#6B6559] font-mono">{starter?.regularPrice}</span>{' '}
                    <strong className="font-mono text-[#C43E26]">{starter?.price}</strong> &bull; Business Plus{' '}
                    <span className="line-through text-[#6B6559] font-mono">{businessPlus?.regularPrice}</span>{' '}
                    <strong className="font-mono text-[#C43E26]">{businessPlus?.price}</strong>. Running costs also 30% off ({blackFridayRunningCost.regularFormatted} &rarr; {blackFridayRunningCost.saleFormatted}/mo).
                  </p>
                  <p className="text-[11px] font-mono font-bold text-[#2A361B]">
                    {blackFridaySale.additionalCostNote} · Beats standard 18% Cloudflare offer
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Link
                    href="/#pricing"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#161513] hover:bg-[#2A361B] text-[#F3EDE0] text-xs font-mono font-bold transition-colors"
                  >
                    <span>Explore 30% Off Pricing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={openIntro}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#EFE0BA] text-[#161513] border border-[#161513] text-xs font-mono font-bold transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current text-[#C43E26]" />
                    <span>Watch Sale Animation</span>
                  </button>
                </div>
              </div>
            )}

            {/* Conversion CTAs — Full-width on mobile for thumb accessibility */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#444F24] hover:bg-[#53612c] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#B6BBD9] group border border-[#52602c]"
              >
                <span>Claim 30% Off Plans</span>
                <ArrowRight className="w-4 h-4 text-[#B6BBD9] transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#1A1D24] hover:bg-[#232731] border border-[#B6BBD9]/30 text-[#B6BBD9] hover:text-white text-xs sm:text-sm font-medium transition-all"
              >
                <span>Explore Our Work</span>
              </Link>
            </div>

            {/* Value Indicators using Harvest Gold & Mist */}
            <div className="pt-3 sm:pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs font-mono text-[#B6BBD9]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#AD8820] shrink-0" />
                <span>Bespoke Engineering</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#AD8820] shrink-0" />
                <span>Studio Photography</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#AD8820] shrink-0" />
                <span>Performance Marketing</span>
              </div>
            </div>

          </div>

          {/* ── Right Column: Enlarged Hero Visual Asset (6 cols) ── */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[1.75rem] sm:rounded-[2.5rem] overflow-hidden border border-[#B6BBD9]/30 hover:border-[#AD8820]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-[#16181F] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[1/1] w-full min-h-[300px] sm:min-h-[460px] lg:min-h-[560px]">
              <Image
                src="/Image for the Website/Hero Section main image.png"
                alt="EdgeLab Digital Solutions — Websites, Content and Performance Marketing"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Multi-tone Ambient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14]/90 via-transparent to-transparent pointer-events-none" />

              {/* Floating Top Badge */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between pointer-events-none">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D0F14]/85 backdrop-blur-md border border-[#B6BBD9]/30 text-[11px] font-mono text-[#B6BBD9] shadow-md">
                  <span className="w-2 h-2 rounded-full bg-[#AD8820]" />
                  <span>EDGELAB STUDIO & ENGINEERING</span>
                </div>
                <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C43E26] text-[10px] font-mono font-bold text-[#F3EDE0] uppercase shadow-md border border-[#161513]">
                  <span>BLACK FRIDAY · 30% OFF</span>
                </div>
              </div>

              {/* Verified Direct Contact Floating Strip */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#0D0F14]/90 backdrop-blur-md border border-[#B6BBD9]/20 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#AD8820]">
                    DIRECT AGENCY LINE
                  </div>
                  <div className="text-xs sm:text-sm font-mono font-bold text-white">
                    {CONTACT.phoneDisplay}
                  </div>
                </div>

                <a
                  href={getWhatsAppUrl("Hi EdgeLab, I'd like to claim the 30% Black Friday Sale (till 2 December) for our website.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#444F24] hover:bg-[#53612c] text-white text-xs font-semibold transition-all shadow-xs"
                  aria-label="Direct WhatsApp Enquiry"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#AD8820]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
