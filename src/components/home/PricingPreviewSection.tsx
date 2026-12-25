'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight, ShieldCheck, Snowflake, Sparkles } from 'lucide-react';
import { getWhatsAppUrl } from '@/config/site';
import { useCurrency } from '@/context/CurrencyContext';
import { PricingSectionObserver } from '@/components/ui/PricingSectionObserver';
import { SnowDriftCard } from '@/components/christmas/SnowDriftCard';
import { SnowLedge } from '@/components/christmas/SnowLedge';
import {
  ChristmasStringLights,
  HollyCornerAccent,
  WrappedGiftsCluster,
} from '@/components/christmas/ChristmasDecorations';

export const PricingPreviewSection: React.FC = () => {
  const { pricingTiers, cloudflarePromo, monthlyRunningCost, regularMonthlyRunningCost } = useCurrency();

  return (
    <PricingSectionObserver id="pricing">
      <section className="py-20 sm:py-28 bg-gradient-to-b from-[#0E1E16] via-[#12261C] to-[#0B1711] text-white border-y border-[#3BB371]/25 relative overflow-x-clip">
        {/* Draped Fairy Lights Across Pricing Section Top */}
        <ChristmasStringLights
          variant="section"
          bulbCount={24}
          className="absolute top-0 inset-x-0 h-7 sm:h-8 z-20 opacity-95"
        />

        {/* Ambient Holiday Wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/4 w-[600px] h-[350px] bg-[#3BB371]/10 rounded-full blur-[160px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 w-[500px] h-[350px] bg-[#C8282E]/10 rounded-full blur-[160px]"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="relative inline-flex mb-4 mt-2">
                <SnowLedge variant="pill" peakHeight={9} insetPx={16} />
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C8282E] border border-[#F7D560]/40 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-sm">
                  <Snowflake className="w-3.5 h-3.5 text-[#F7D560]" />
                  <span>04 &bull; CHRISTMAS PRICING (40% OFF EVERY PLAN)</span>
                </div>
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight leading-[1.12]">
                Snow-Dusted Savings. <span className="italic font-light text-[#8CF0B9]">Flat 40% Off Every Tier.</span>
              </h2>
              <p className="text-base text-[#D6E6DC]/85 mt-4 leading-relaxed font-light">
                Every website package &amp; monthly running cost is discounted <strong className="text-[#F7D560]">40% OFF</strong> for Christmas.{' '}
                <span className="text-[#8CF0B9] font-mono text-xs sm:text-sm inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#F7D560]" />
                  <span>Move cursor through the snow perched on top of each card to brush it away.</span>
                </span>
              </p>
            </div>

            <div className="flex items-end gap-4 self-start md:self-end shrink-0">
              <WrappedGiftsCluster size="sm" className="hidden sm:block" />
              <Link
                href="/pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-[#C8282E] hover:bg-[#b02026] text-white text-xs font-bold tracking-wide transition-all shadow-sm border border-[#F7D560]/40 active:scale-[0.98]"
              >
                <span>Compare All 40% Off Details</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F7D560]" />
              </Link>
            </div>
          </div>

          {/* 4 Interactive Snow-Capped Pricing Cards Grid (Badge inside header so top border snow stays unobstructed) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-12 pt-5">
            {pricingTiers.map((tier) => {
              const isHighlighted = tier.highlighted;
              return (
                <SnowDriftCard
                  key={tier.id}
                  highlighted={isHighlighted}
                  className={isHighlighted ? 'lg:-translate-y-2 z-10' : ''}
                >
                  <div
                    className={`p-6 sm:p-7 rounded-3xl h-full flex flex-col justify-between transition-all duration-300 relative ${
                      isHighlighted
                        ? 'bg-[#09150F] text-white border-2 border-[#F7D560] shadow-[0_20px_50px_rgba(0,0,0,0.45)]'
                        : 'bg-[#12261C]/95 text-white border border-[#3BB371]/35 hover:border-[#F7D560]/70 shadow-md'
                    }`}
                  >
                    {isHighlighted && (
                      <HollyCornerAccent className="pointer-events-none absolute -top-2.5 -right-2 w-10 h-9 z-20 drop-shadow-md" />
                    )}
                    <div>
                      {/* Discount Tag cleanly positioned below top border */}
                      {tier.badge && (
                        <div className="mb-3">
                          <span
                            className={`inline-flex px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs ${
                              isHighlighted
                                ? 'bg-[#C8282E] text-white border border-[#F7D560]/60'
                                : 'bg-[#1D4B32] text-[#F7D560] border border-[#3BB371]/50'
                            }`}
                          >
                            {tier.badge}
                          </span>
                        </div>
                      )}

                      {/* Top Tier Label */}
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`text-xs font-mono uppercase tracking-wider font-bold ${
                            isHighlighted ? 'text-[#F7D560]' : 'text-[#8CF0B9]'
                          }`}
                        >
                          {tier.name}
                        </span>
                        <span className="text-[11px] font-mono text-[#F7D560]">
                          {tier.period}
                        </span>
                      </div>

                      {/* Pricing Display with Regular Crossed Out */}
                      <div className="mb-4">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          {tier.referencePrice && (
                            <span className="text-base font-mono line-through text-white/45">
                              {tier.referencePrice}
                            </span>
                          )}
                          <span className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-white">
                            {tier.price}
                          </span>
                        </div>

                        <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-mono text-[#F7D560]">
                          <span>Save {tier.saleSavings} (40% OFF)</span>
                        </div>

                        {/* Running Cost Benefit Tag */}
                        <div
                          className={`mt-2 py-1 px-2.5 rounded-lg text-xs font-mono inline-block ${
                            isHighlighted
                              ? 'bg-[#152D20] text-[#8CF0B9] border border-[#3BB371]/35'
                              : 'bg-[#0C1912] text-[#D6E6DC] border border-white/15'
                          }`}
                        >
                          Running: <strong>{tier.runningCostBenefit}</strong>
                        </div>

                        {isHighlighted && (
                          <div className="mt-2 text-[11px] font-mono text-[#F7D560] font-semibold">
                            Beats 18% CF Promo ({cloudflarePromo.discountedPriceFormatted})
                          </div>
                        )}
                      </div>

                      <p className="text-xs leading-relaxed mb-6 font-light text-[#D6E6DC]/85">
                        {tier.description}
                      </p>

                      {/* Deliverables List */}
                      <div className="space-y-2.5 pt-4 border-t border-white/15 mb-8">
                        {tier.deliverables.slice(0, 5).map((d, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2 text-xs">
                            <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#3BB371]" />
                            <span className="text-gray-100">{d}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="pb-1">
                      <a
                        href={getWhatsAppUrl(`Hi EdgeLab, I'd like to claim the 40% Christmas discount on the ${tier.name} package (${tier.price}).`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full min-h-[46px] inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs font-bold transition-all shadow-xs active:scale-[0.98] ${
                          isHighlighted
                            ? 'bg-[#C8282E] hover:bg-[#b02026] text-white border border-[#F7D560]/50'
                            : 'bg-[#1B422C] hover:bg-[#235439] text-white border border-[#3BB371]/40'
                        }`}
                      >
                        <span>{tier.cta}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F7D560]" />
                      </a>
                    </div>
                  </div>
                </SnowDriftCard>
              );
            })}
          </div>

          {/* Pricing Clarification Bar */}
          <div className="relative mt-1 max-w-4xl mx-auto">
            <SnowLedge variant="card" peakHeight={11} insetPx={18} />
            <div className="p-4 rounded-2xl bg-[#0B1711]/90 border border-[#3BB371]/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D6E6DC] text-center sm:text-left shadow-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#F7D560] shrink-0" />
                <span className="font-semibold text-white">
                  Running costs are also 40% off at {monthlyRunningCost}/month (reg. {regularMonthlyRunningCost}/mo) after included free months.
                </span>
              </div>

              <Link
                href="/pricing"
                className="text-[#8CF0B9] font-semibold hover:text-[#F7D560] transition-colors shrink-0"
              >
                Review Full Christmas Pricing &amp; FAQ &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PricingSectionObserver>
  );
};
