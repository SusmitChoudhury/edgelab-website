'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight, ShieldCheck, Play, Tag } from 'lucide-react';
import { getWhatsAppUrl } from '@/config/site';
import { useCurrency } from '@/context/CurrencyContext';
import { useBlackFriday } from '@/context/BlackFridayContext';
import { PricingSectionObserver } from '@/components/ui/PricingSectionObserver';

export const PricingPreviewSection: React.FC = () => {
  const {
    pricingTiers,
    monthlyRunningCost,
    regularMonthlyRunningCost,
    blackFridaySale,
  } = useCurrency();
  const { openIntro } = useBlackFriday();

  return (
    <PricingSectionObserver id="pricing">
      <section className="py-20 sm:py-28 bg-[#F5F7FC] text-[#212413] border-b border-[#DDE2EE] relative overflow-hidden">
        {/* Subtle Editorial Warm Wash Behind Highlighted Pricing */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[420px] bg-gradient-to-b from-[#EFE0BA]/45 via-[#F3EDE0]/30 to-transparent rounded-full blur-[120px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B6BBD9]/60 text-[#212413] text-xs font-mono font-semibold uppercase tracking-wider mb-4 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C43E26]" />
                <span>04 &bull; Investment Structure &bull; Black Friday Highlight</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif text-[#212413] tracking-tight leading-[1.12]">
                Predictable Pricing.{' '}
                <span className="italic font-light text-[#C43E26]">30% Off Till 2 Dec.</span>
              </h2>
              <p className="text-base text-gray-600 mt-4 leading-relaxed font-light">
                Every EdgeLab package is highlighted in our Longest Black Friday Sale — all plans at 30% OFF with additional running &amp; add-on costs included.
              </p>
            </div>

            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-[#444F24] hover:bg-[#53612c] text-white text-xs font-semibold tracking-wide transition-all self-start md:self-end shrink-0 shadow-sm active:scale-[0.98]"
            >
              <span>Compare Full Pricing Details</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B6BBD9]" />
            </Link>
          </div>

          {/* ── Highlighted Longest Black Friday Sale Editorial Banner ── */}
          {blackFridaySale.isActive && (
            <div className="mb-12 p-5 sm:p-7 bg-[#F3EDE0] text-[#161513] border-2 border-[#161513] shadow-[8px_8px_0px_#C43E26] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C43E26] text-[#F3EDE0] text-xs font-mono font-bold uppercase tracking-wider">
                    <Tag className="w-3.5 h-3.5" />
                    <span>30% OFF ALL PLANS</span>
                  </span>
                  <span className="px-2.5 py-1 bg-[#EFE0BA] border border-[#161513] text-[#161513] text-xs font-mono font-bold uppercase">
                    {blackFridaySale.validUntilLabel} ({blackFridaySale.dateRangeLabel})
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#161513]">
                  Longest Black Friday Sale — Till 2 December
                </h3>
                <p className="text-xs sm:text-sm font-mono text-[#2A361B] font-semibold">
                  {blackFridaySale.additionalCostNote} — Standard running cost also reduced 30% from{' '}
                  <span className="line-through text-[#6B6559]">{regularMonthlyRunningCost}/mo</span> to{' '}
                  <span className="text-[#C43E26] font-bold">{monthlyRunningCost}/mo</span>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={openIntro}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#EFE0BA] border border-[#161513] text-[#161513] text-xs font-mono font-bold transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-[#C43E26]" />
                  <span>Watch Campaign Film</span>
                </button>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#161513] hover:bg-[#2A361B] text-[#F3EDE0] text-xs font-mono font-bold transition-colors"
                >
                  <span>Full Breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* 4 Pricing Cards Grid — Highlighted Sale Elevation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-12 pt-2">
            {pricingTiers.map((tier) => {
              const isHighlighted = tier.highlighted;
              return (
                <div
                  key={tier.id}
                  className={`p-6 sm:p-7 rounded-3xl flex flex-col justify-between transition-all duration-300 relative ${
                    isHighlighted
                      ? 'bg-[#122311] text-white border-2 border-[#C43E26] ring-4 ring-[#C43E26]/15 shadow-[0_24px_60px_rgba(18,35,17,0.28)] lg:scale-[1.03] z-10'
                      : 'bg-white text-[#212413] border-2 border-[#161513]/15 hover:border-[#C43E26] shadow-[0_12px_32px_rgba(22,21,19,0.06)] hover:shadow-xl'
                  }`}
                >
                  {/* Top Sale / Featured Badge */}
                  {tier.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-md whitespace-nowrap border ${
                        isHighlighted
                          ? 'bg-[#C43E26] text-[#F3EDE0] border-[#161513]'
                          : 'bg-[#F3EDE0] text-[#C43E26] border-[#C43E26]'
                      }`}
                    >
                      {tier.badge}
                    </div>
                  )}

                  <div>
                    {/* Top Tier Label */}
                    <div className="flex items-center justify-between mb-3 pt-1">
                      <span
                        className={`text-xs font-mono uppercase tracking-wider font-bold ${
                          isHighlighted ? 'text-[#E8C067]' : 'text-[#212413]'
                        }`}
                      >
                        {tier.name}
                      </span>
                      <span
                        className={`text-[11px] font-mono font-semibold ${
                          isHighlighted ? 'text-[#B6BBD9]' : 'text-[#C43E26]'
                        }`}
                      >
                        {tier.period}
                      </span>
                    </div>

                    {/* Highlighted Price Block */}
                    <div
                      className={`mb-4 p-4 rounded-2xl border ${
                        isHighlighted
                          ? 'bg-[#1a3118] border-[#AD8820]/50'
                          : 'bg-[#F3EDE0]/75 border-[#161513]/15'
                      }`}
                    >
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        {tier.referencePrice && (
                          <span
                            className={`text-base font-mono line-through ${
                              isHighlighted ? 'text-[#B6BBD9]/70' : 'text-[#6B6559]'
                            }`}
                          >
                            {tier.referencePrice}
                          </span>
                        )}
                        <span
                          className={`text-3xl sm:text-4xl font-serif font-bold tracking-tight ${
                            isHighlighted ? 'text-white' : 'text-[#C43E26]'
                          }`}
                        >
                          {tier.price}
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] font-mono font-bold">
                        <span className={isHighlighted ? 'text-[#E8C067]' : 'text-[#2A361B]'}>
                          Save {tier.saleSavings}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] ${
                            isHighlighted ? 'bg-[#C43E26] text-white' : 'bg-[#161513] text-[#F3EDE0]'
                          }`}
                        >
                          -{tier.saleDiscountPercent}%
                        </span>
                      </div>

                      {/* Running Cost Benefit Tag */}
                      <div
                        className={`mt-2.5 py-1 px-2.5 rounded-lg text-[11px] font-mono ${
                          isHighlighted
                            ? 'bg-[#122311] text-[#E8C067] border border-[#AD8820]/40'
                            : 'bg-white text-[#212413] border border-[#161513]/15'
                        }`}
                      >
                        Running Cost: <strong>{tier.runningCostBenefit}</strong>
                      </div>
                    </div>

                    <p
                      className={`text-xs leading-relaxed mb-5 font-light ${
                        isHighlighted ? 'text-[#B6BBD9]/95' : 'text-gray-600'
                      }`}
                    >
                      {tier.description}
                    </p>

                    {/* Deliverables List */}
                    <div
                      className={`space-y-2.5 pt-4 border-t mb-7 ${
                        isHighlighted ? 'border-white/15' : 'border-[#EEF1F8]'
                      }`}
                    >
                      {tier.deliverables.slice(0, 5).map((d, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2 text-xs">
                          <Check
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isHighlighted ? 'text-[#E8C067]' : 'text-[#C43E26]'
                            }`}
                          />
                          <span className={isHighlighted ? 'text-gray-100' : 'text-[#212413]'}>
                            {d}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom CTA */}
                  <div>
                    <a
                      href={getWhatsAppUrl(
                        `Hi EdgeLab, I'd like to claim the ${tier.name} package at 30% OFF (${tier.price}, reg. ${tier.regularPrice}) under the Longest Black Friday Sale till 2 December (*additional cost included).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full min-h-[46px] inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs font-bold transition-all shadow-xs active:scale-[0.98] ${
                        isHighlighted
                          ? 'bg-[#C43E26] hover:bg-[#a9331e] text-[#F3EDE0] border border-[#161513]'
                          : 'bg-[#161513] hover:bg-[#2A361B] text-[#F3EDE0] border border-[#161513]'
                      }`}
                    >
                      <span>{tier.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pricing Clarification Bar */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-[#161513]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-700 max-w-4xl mx-auto text-center sm:text-left shadow-2xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C43E26] shrink-0" />
              <span className="font-semibold text-[#212413]">
                {blackFridaySale.additionalCostNote}: running cost also 30% off at {monthlyRunningCost}/mo (reg. {regularMonthlyRunningCost}/mo) till 2 Dec.
              </span>
            </div>

            <Link
              href="/pricing"
              className="text-[#C43E26] font-mono font-bold hover:text-[#161513] transition-colors shrink-0"
            >
              Review Full Pricing &amp; FAQ &rarr;
            </Link>
          </div>

        </div>
      </section>
    </PricingSectionObserver>
  );
};
