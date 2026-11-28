'use client';

import React from 'react';
import { getWhatsAppUrl } from '@/config/site';
import { useCurrency } from '@/context/CurrencyContext';
import { PricingTierData } from '@/config/currency';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

export const PricingSection: React.FC = () => {
  const { pricingTiers, monthlyRunningCost, regularMonthlyRunningCost, blackFridaySale } = useCurrency();

  return (
    <section className="py-24 md:py-32 bg-[#F6FAF7] border-y border-[#E2EDE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EDE0] border border-[#161513] text-[#C43E26] text-xs font-mono font-bold uppercase tracking-wider mb-4">
            13 / Longest Black Friday Sale · Till 2 December
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#0F1713] tracking-tight leading-[1.12] mb-6">
            All Plans <span className="italic font-light text-[#C43E26]">30% Off.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#3B4E44] leading-relaxed">
            Every business package and additional running cost ({regularMonthlyRunningCost}/mo &rarr; {monthlyRunningCost}/mo) is 30% off till 2 December. {blackFridaySale.additionalCostNote}.
          </p>
        </div>

        {/* 4-Tier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-12 pt-2">
          {pricingTiers.map((tier: PricingTierData) => {
            return (
              <div
                key={tier.name}
                className={`p-6 sm:p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 relative ${
                  tier.highlighted
                    ? 'bg-[#122311] text-white border-2 border-[#C43E26] shadow-[0_20px_50px_rgba(18,35,17,0.22)]'
                    : 'bg-white text-[#121A16] border-2 border-[#161513]/15 shadow-sm hover:border-[#C43E26]'
                }`}
              >
                {tier.badge && (
                  <div
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider whitespace-nowrap ${
                      tier.highlighted
                        ? 'bg-[#C43E26] text-[#F3EDE0]'
                        : 'bg-[#F3EDE0] text-[#C43E26] border border-[#C43E26]'
                    }`}
                  >
                    {tier.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4 pt-1">
                    <span
                      className={`text-xs font-mono uppercase tracking-widest font-bold ${
                        tier.highlighted ? 'text-[#E8C067]' : 'text-[#18553D]'
                      }`}
                    >
                      {tier.name}
                    </span>
                    <span
                      className={`text-[11px] font-mono font-bold ${
                        tier.highlighted ? 'text-[#B6BBD9]' : 'text-[#C43E26]'
                      }`}
                    >
                      {tier.period}
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-baseline gap-2">
                      {tier.referencePrice && (
                        <span
                          className={`text-base font-mono line-through ${
                            tier.highlighted ? 'text-[#B6BBD9]/60' : 'text-[#6B6559]'
                          }`}
                        >
                          {tier.referencePrice}
                        </span>
                      )}
                      <span className="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
                        {tier.price}
                      </span>
                    </div>
                    <div className={`text-[11px] font-mono font-bold mt-1 ${tier.highlighted ? 'text-[#E8C067]' : 'text-[#2A361B]'}`}>
                      Save {tier.saleSavings} (30% OFF)
                    </div>
                  </div>

                  <p
                    className={`text-xs leading-relaxed mb-6 ${
                      tier.highlighted ? 'text-[#B1D5C4]' : 'text-[#566B60]'
                    }`}
                  >
                    {tier.description}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-[#DFEDE4]/30 mb-8">
                    {tier.features.map((f: string, fIdx: number) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.highlighted ? 'text-[#E8C067]' : 'text-[#C43E26]'
                          }`}
                        />
                        <span className={tier.highlighted ? 'text-[#E1EFE7]' : 'text-[#2A3E33]'}>
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <a
                    href="#enquiry"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold transition-all ${
                      tier.highlighted
                        ? 'bg-[#C43E26] hover:bg-[#a9331e] text-[#F3EDE0] shadow-md'
                        : 'bg-[#161513] hover:bg-[#2A361B] text-[#F3EDE0]'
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

        {/* Pricing Clarification Note */}
        <div className="p-4 rounded-2xl bg-[#F3EDE0] border-2 border-[#161513] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#161513] max-w-4xl mx-auto text-center sm:text-left">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C43E26] shrink-0" />
            <span className="font-semibold">
              {blackFridaySale.additionalCostNote}: all plans &amp; running costs ({monthlyRunningCost}/mo) are 30% off till 2 December.
            </span>
          </div>

          <a
            href={getWhatsAppUrl("Hi EdgeLab, I'd like to claim the 30% Black Friday Sale (till 2 Dec) for a custom business project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C43E26] font-mono font-bold hover:underline shrink-0"
          >
            Claim 30% Off on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
};
