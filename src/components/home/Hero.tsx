'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageSquare, CheckCircle2, Snowflake, Calculator, Sparkles } from 'lucide-react';
import { getWhatsAppUrl, CONTACT } from '@/config/site';
import { useCurrency } from '@/context/CurrencyContext';
import { ChristmasHeroBanner } from '@/components/christmas/ChristmasHeroBanner';
import { SnowLedge } from '@/components/christmas/SnowLedge';
import {
  HangingOrnaments,
  HollyCornerAccent,
  WrappedGiftsCluster,
} from '@/components/christmas/ChristmasDecorations';

export const Hero: React.FC = () => {
  const { cloudflarePromo, pricingTiers } = useCurrency();
  const businessPlus = pricingTiers.find((t) => t.id === 'business-plus');
  const starter = pricingTiers.find((t) => t.id === 'starter');

  return (
    <section className="edgelab-hero-stage relative pt-24 pb-16 md:pt-28 md:pb-24 bg-[#0B1210] text-white overflow-x-clip">
      {/* ── Christmas Festive Ambient Lighting (Alpine Emerald + Crimson + Gold) ── */}
      <div
        className="absolute top-12 left-10 w-[520px] h-[420px] bg-[#3BB371]/12 rounded-full blur-[150px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-1/4 w-[550px] h-[450px] bg-[#C8282E]/12 rounded-full blur-[160px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 left-1/3 w-[600px] h-[350px] bg-[#F7D560]/10 rounded-full blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      {/* ── Interactive Christmas Tree + Snowfall Banner Above Hero ── */}
      <div className="mb-8 sm:mb-12">
        <ChristmasHeroBanner ctaHref="/#pricing" showSantaReplay />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* ── Left Column: Headline, Copy, Christmas Offer Card & CTAs (6 cols) ── */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            {/* Top Festive Hero Tab Bar with real snow stuck directly ABOVE its top border */}
            <div className="relative inline-flex max-w-full mt-2">
              <SnowLedge variant="pill" peakHeight={9} insetPx={16} />
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-[#13251B] border border-[#3BB371]/40 text-[11px] sm:text-xs font-mono text-[#D6E6DC] shadow-xs max-w-full">
                <Snowflake className="w-3.5 h-3.5 text-[#F7D560] shrink-0" />
                <span>
                  CHRISTMAS EDITION &bull; 40% OFF ALL TYPES OF WEBSITES
                </span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-white tracking-tight leading-[1.12] sm:leading-[1.08]">
              Build Your Digital Presence.{' '}
              <span className="italic font-light text-[#8CF0B9]">
                Unwrap 40% Savings.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-sm sm:text-lg text-[#D6E6DC]/90 leading-relaxed font-light">
              Websites, studio photography, reels, and growth systems — now <strong className="text-[#F7D560]">40% OFF every package &amp; running cost</strong> (Starter from{' '}
              <span className="line-through text-white/45 font-mono">{starter?.regularPrice}</span>{' '}
              <span className="text-[#8CF0B9] font-mono font-bold">{starter?.price}</span>).
            </p>

            {/* ── Festive 40% Christmas + Cloudflare Tab Card with Snow Perched Above Border ── */}
            <div className="relative mt-1">
              <SnowLedge variant="card" peakHeight={14} insetPx={14} />
              <div className="relative p-4 sm:p-5 rounded-2xl bg-[#112018]/95 border border-[#C8282E]/55 hover:border-[#F7D560]/70 transition-all shadow-[0_6px_30px_rgba(200,40,46,0.16)] group">
                <HollyCornerAccent className="pointer-events-none absolute -top-2.5 -right-2 w-10 h-9 z-20 drop-shadow-md" />
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C8282E] text-white text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase">
                      <Sparkles className="w-3 h-3 text-[#F7D560]" />
                      CHRISTMAS 40% OFF
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-mono text-[#F7D560] font-semibold">
                      ALL WEBSITES &bull; 26 DEC
                    </span>
                  </div>
                  <div className="text-[11px] sm:text-xs font-mono text-[#8CF0B9]">
                    100k Req/Day Free Tier
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-200 leading-snug mb-3">
                  Business Plus is now <span className="line-through text-gray-400 font-mono">{businessPlus?.regularPrice}</span>{' '}
                  <strong className="text-white font-mono">{businessPlus?.price}</strong> (40% OFF — beating our standard 18% Cloudflare offer of{' '}
                  <span className="text-[#F7D560] font-mono">{cloudflarePromo.discountedPriceFormatted}</span>) with 3 months running cost free.
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Link
                    href="/cloudflare-workers-calculator"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F6821F] hover:text-[#FAAD3F] transition-colors group-hover:underline"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    <span>Launch Cloudflare Calculator</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <span className="text-gray-500 hidden sm:inline">&bull;</span>
                  <Link
                    href="/#pricing"
                    className="text-[10px] sm:text-[11px] font-mono text-[#8CF0B9] hover:underline block sm:inline"
                  >
                    Brush snow off pricing cards below &darr;
                  </Link>
                  <WrappedGiftsCluster size="xs" className="hidden sm:block ml-auto" />
                </div>
              </div>
            </div>

            {/* Conversion CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#C8282E] hover:bg-[#b02026] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#F7D560] group border border-[#F7D560]/40"
              >
                <span>Explore 40% Off Plans</span>
                <ArrowRight className="w-4 h-4 text-[#F7D560] transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/work"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#13251B] hover:bg-[#193325] border border-[#3BB371]/35 text-[#D6E6DC] hover:text-white text-xs sm:text-sm font-medium transition-all"
              >
                <span>Explore Our Work</span>
              </Link>
            </div>

            {/* Value Indicators */}
            <div className="pt-3 sm:pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs font-mono text-[#D6E6DC]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3BB371] shrink-0" />
                <span>Bespoke Engineering</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F7D560] shrink-0" />
                <span>Studio Photography</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E13B3F] shrink-0" />
                <span>Performance Marketing</span>
              </div>
            </div>
          </div>

          {/* ── Right Column: Hero Visual Asset with Top Snow Ledge ── */}
          <div className="lg:col-span-6 relative">
            <div className="relative overflow-visible">
              <SnowLedge variant="card" peakHeight={17} insetPx={20} highlighted />
              <div className="relative rounded-[1.75rem] sm:rounded-[2.5rem] overflow-hidden border border-[#3BB371]/35 hover:border-[#F7D560]/60 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.55)] bg-[#101D16] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[1/1] w-full min-h-[300px] sm:min-h-[460px] lg:min-h-[560px]">
                <Image
                  src="/assets/showcase/hero-studio-v2.jpg"
                  alt="EdgeLab Studio — Bespoke Web Engineering, Visual Production & Performance Marketing"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1210]/90 via-transparent to-transparent pointer-events-none" />

                {/* Hanging Holiday Ornaments Inside Top Corner of Studio Frame */}
                <HangingOrnaments className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 z-20 opacity-95 drop-shadow-md" />

                <div className="absolute top-5 left-5 right-5 flex items-center justify-between pointer-events-none">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B1210]/85 backdrop-blur-md border border-[#3BB371]/40 text-[11px] font-mono text-[#D6E6DC] shadow-md">
                    <Image
                      src="/assets/brand/logo-mark.png"
                      alt="EdgeLab mark"
                      width={370}
                      height={436}
                      className="h-3.5 w-auto object-contain shrink-0"
                    />
                    <span>EDGELAB STUDIO &bull; CHRISTMAS</span>
                  </div>
                  <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C8282E]/95 backdrop-blur-md text-[10px] font-mono font-bold text-white uppercase shadow-md border border-[#F7D560]/40">
                    <span>40% OFF ALL PLANS</span>
                  </div>
                </div>

                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#0B1210]/90 backdrop-blur-md border border-[#3BB371]/30 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#F7D560]">
                      CHRISTMAS CONCIERGE LINE
                    </div>
                    <div className="text-xs sm:text-sm font-mono font-bold text-white">
                      {CONTACT.phoneDisplay}
                    </div>
                  </div>

                  <a
                    href={getWhatsAppUrl("Hi EdgeLab, I'd like to claim the 40% Christmas Sale for our website.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1C4D33] hover:bg-[#256241] border border-[#3BB371]/40 text-white text-xs font-semibold transition-all shadow-xs"
                    aria-label="Direct WhatsApp Enquiry"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#F7D560]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
