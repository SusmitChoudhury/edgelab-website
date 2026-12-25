'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Server,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import { getWhatsAppUrl } from '@/config/site';
import { useCurrency } from '@/context/CurrencyContext';
import { PricingSectionObserver } from '@/components/ui/PricingSectionObserver';
import { ChristmasHeroBanner } from '@/components/christmas/ChristmasHeroBanner';
import { SnowDriftCard } from '@/components/christmas/SnowDriftCard';
import { SnowLedge } from '@/components/christmas/SnowLedge';
import { HollyCornerAccent, WrappedGiftsCluster } from '@/components/christmas/ChristmasDecorations';

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [businessPlusCloudflareFree, setBusinessPlusCloudflareFree] = useState<boolean>(false);
  const { pricingTiers, cloudflarePromo, monthlyRunningCost, regularMonthlyRunningCost } = useCurrency();

  const starterTier = pricingTiers.find((t) => t.id === 'starter');
  const businessPlusTier = pricingTiers.find((t) => t.id === 'business-plus');
  const edgeCareTier = pricingTiers.find((t) => t.id === 'edgecare');
  const ultimateTier = pricingTiers.find((t) => t.id === 'ultimate');

  const faqs = [
    {
      q: 'How does the 40% Christmas Sale work across all types of websites & plans?',
      a: `For our Christmas & 26 December celebration, every EdgeLab package setup fee AND monthly running cost is discounted by 40% (${starterTier?.price} Starter, ${businessPlusTier?.price} Business Plus, ${edgeCareTier?.price} EdgeCare, ${ultimateTier?.price} EdgeLab Ultimate, and ${monthlyRunningCost}/month running cost instead of ${regularMonthlyRunningCost}/month) across all types of websites!`,
    },
    {
      q: 'How does the included running cost benefit work?',
      a: `Business Plus includes your first 3 months of running cost, EdgeCare includes your first 6 months, and EdgeLab Ultimate includes lifetime running cost under a qualifying written service agreement. After any included period, the 40%-discounted running cost is ${monthlyRunningCost}/month (regular ${regularMonthlyRunningCost}/month).`,
    },
    {
      q: 'How does the 18% Cloudflare Workers Free promotion compare to the 40% Christmas discount?',
      a: `Our standard 18% Cloudflare Workers Free offer discounts Business Plus to ${cloudflarePromo.discountedPriceFormatted}. Right now, the flat 40% Christmas discount brings Business Plus even lower to ${businessPlusTier?.price} (saving ${businessPlusTier?.saleSavings}) regardless of hosting choice.`,
    },
    {
      q: 'Are third-party costs like domain names or Meta ads included?',
      a: 'No. Third-party expenses—including custom domain registrations, external email services, paid third-party AI APIs, and Meta advertising spend—are separate costs paid directly to their respective providers. EdgeLab manages and executes the campaigns and infrastructure transparently.',
    },
    {
      q: 'Do I own the website source code and digital assets?',
      a: 'Yes, 100%. We provide clean, hand-written Next.js code with zero proprietary builder lock-in. All photography, video files, and source code belong to your business upon project completion.',
    },
  ];

  return (
    <PricingSectionObserver id="pricing">
      <div className="pt-24 sm:pt-28 pb-24 bg-[#0B1711] text-white min-h-screen relative overflow-x-clip">
        {/* Festive Pine, Crimson & Champagne Ambient Lighting */}
        <div
          className="absolute top-0 left-1/4 w-[900px] h-[420px] bg-[#3BB371]/12 rounded-full blur-[150px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/3 right-10 w-[550px] h-[380px] bg-[#C8282E]/12 rounded-full blur-[160px] pointer-events-none"
          aria-hidden="true"
        />

        {/* Christmas Tree + Snowfall Banner visible on Desktop & Mobile Pricing Page */}
        <div className="mb-10 sm:mb-14">
          <ChristmasHeroBanner compact ctaHref="#pricing-cards" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Page Header */}
          <div className="max-w-3xl mb-14">
            <div className="relative inline-flex mb-4 mt-2">
              <SnowLedge variant="pill" peakHeight={9} insetPx={16} />
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C8282E] border border-[#F7D560]/45 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-sm">
                <Snowflake className="w-3.5 h-3.5 text-[#F7D560]" />
                <span>CHRISTMAS EDITION &bull; 40% OFF ALL TYPES OF WEBSITES</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif text-white tracking-tight leading-[1.05] mb-5">
              Christmas Pricing. <span className="italic font-light text-[#8CF0B9]">40% Off Every Tier.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#D6E6DC]/90 leading-relaxed font-light">
              Every setup fee and monthly running cost is reduced by <strong className="text-[#F7D560]">40% OFF</strong>.{' '}
              <span className="inline-flex items-center gap-1 text-sm font-mono text-[#8CF0B9]">
                <Sparkles className="w-3.5 h-3.5 text-[#F7D560]" />
                <span>Move your cursor across the snow piled on top of any card to brush it away.</span>
              </span>
            </p>
          </div>

          {/* 4 Approved Pricing Cards Grid with Brushable Top-Border Snow */}
          <div id="pricing-cards" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 items-stretch pt-5">
            {pricingTiers.map((tier) => {
              const isHighlighted = tier.highlighted;
              const isBusinessPlus = tier.id === 'business-plus';
              const displayPrice =
                isBusinessPlus && businessPlusCloudflareFree
                  ? tier.cloudflareDiscountedPrice
                  : tier.price;

              return (
                <SnowDriftCard
                  key={tier.id}
                  highlighted={isHighlighted}
                  className={isHighlighted ? 'lg:-translate-y-2 z-10' : ''}
                >
                  <div
                    className={`p-6 sm:p-7 rounded-3xl h-full flex flex-col justify-between transition-all duration-300 relative ${
                      isHighlighted
                        ? 'bg-[#09150F] text-white border-2 border-[#F7D560] shadow-2xl'
                        : 'bg-[#12261C]/95 text-white border border-[#3BB371]/35 hover:border-[#F7D560]/70 shadow-md'
                    }`}
                  >
                    {isHighlighted && (
                      <HollyCornerAccent className="pointer-events-none absolute -top-2.5 -right-2 w-10 h-9 z-20 drop-shadow-md" />
                    )}
                    <div>
                      {/* Discount Badge inside upper header so top roof border snow sits cleanly uninterrupted */}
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

                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`text-xs font-mono font-bold uppercase tracking-wider ${
                            isHighlighted ? 'text-[#F7D560]' : 'text-[#8CF0B9]'
                          }`}
                        >
                          {tier.name}
                        </span>
                        <span className="text-[11px] font-mono text-[#F7D560]">
                          {tier.period}
                        </span>
                      </div>

                      {/* Price */}
                      <div className="mb-4">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          {tier.referencePrice && (
                            <span className="text-base font-mono line-through text-white/45">
                              {tier.referencePrice}
                            </span>
                          )}
                          <span className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-white">
                            {displayPrice}
                          </span>
                        </div>

                        <div className="mt-1 text-[11px] font-mono text-[#F7D560]">
                          Save {tier.saleSavings} (40% Christmas Off)
                        </div>

                        {/* Running Cost Benefit Pill */}
                        <div
                          className={`mt-2 py-1 px-2.5 rounded-lg text-xs font-mono inline-block ${
                            isHighlighted
                              ? 'bg-[#152D20] text-[#8CF0B9] border border-[#3BB371]/40'
                              : 'bg-[#0C1912] text-[#D6E6DC] border border-white/15'
                          }`}
                        >
                          Running: <strong>{tier.runningCostBenefit}</strong>
                        </div>

                        {/* Interactive Cloudflare Comparison Toggle for Business Plus */}
                        {isBusinessPlus && (
                          <div className="mt-4 p-3 rounded-2xl bg-[#152D20] border border-[#3BB371]/35 text-xs">
                            <label className="flex items-start gap-2.5 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={businessPlusCloudflareFree}
                                onChange={(e) => setBusinessPlusCloudflareFree(e.target.checked)}
                                className="mt-0.5 rounded accent-[#F7D560] cursor-pointer"
                              />
                              <span className="text-[11px] text-[#D6E6DC]">
                                Preview standard <strong>18% Cloudflare rate</strong> ({tier.cloudflareDiscountedPrice}) vs 40% Christmas price ({tier.price})
                              </span>
                            </label>
                            {businessPlusCloudflareFree && (
                              <div className="mt-2 text-[10px] text-[#8CF0B9] font-mono">
                                Tip: Uncheck to keep your lower 40% Christmas rate ({tier.price}).
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <p className="text-xs mb-6 leading-relaxed font-light text-[#D6E6DC]/85">
                        {tier.description}
                      </p>

                      {/* Deliverables */}
                      <div className="space-y-2.5 pt-4 border-t border-white/15 mb-8">
                        {tier.deliverables.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#3BB371]" />
                            <span className="text-gray-100">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pb-1">
                      <a
                        href={getWhatsAppUrl(`Hi EdgeLab, I'd like to claim the 40% Christmas Sale for ${tier.name} (${displayPrice}).`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full min-h-[46px] inline-flex items-center justify-center py-3.5 px-4 rounded-xl text-xs font-bold font-mono text-center transition-all shadow-xs active:scale-[0.98] ${
                          isHighlighted
                            ? 'bg-[#C8282E] hover:bg-[#b02026] text-white border border-[#F7D560]/50'
                            : 'bg-[#1B422C] hover:bg-[#235439] text-white border border-[#3BB371]/40'
                        }`}
                      >
                        <span>{tier.cta} &rarr;</span>
                      </a>
                    </div>
                  </div>
                </SnowDriftCard>
              );
            })}
          </div>

          {/* Cloudflare Calculator Promotional Banner */}
          <div className="relative mt-1 mb-14">
            <SnowLedge variant="card" peakHeight={13} insetPx={16} />
            <div className="p-6 sm:p-8 rounded-3xl bg-[#102118] text-white border border-[#3BB371]/35 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F7D560]">
                  <Server className="w-4 h-4 text-[#F6821F]" />
                  <span>CLOUDFLARE WORKERS CAMPAIGN</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-white">
                  Want to see if your backend can run on Cloudflare Workers Free?
                </h3>
                <p className="text-xs sm:text-sm text-[#D6E6DC]/85 font-light">
                  Use our interactive calculator to estimate daily backend requests, explore plan limits, and pair zero-fee architecture with Christmas pricing.
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <WrappedGiftsCluster size="sm" className="hidden md:block" />
                <Link
                  href="/cloudflare-workers-calculator"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-full bg-[#C8282E] hover:bg-[#b02026] text-white text-xs font-bold tracking-wide transition-all shrink-0 border border-[#F7D560]/40 active:scale-[0.98]"
                >
                  <span>Launch Cloudflare Calculator</span>
                  <ArrowRight className="w-4 h-4 text-[#F7D560]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Pricing Terms & Disclosures */}
          <div className="p-6 rounded-3xl bg-[#102118]/90 border border-[#3BB371]/30 mb-14 text-xs text-[#D6E6DC]/90 space-y-2">
            <h4 className="font-serif font-bold text-sm text-[#F7D560]">Official Christmas Pricing Conditions (40% Off All Types of Websites):</h4>
            <ul className="list-disc list-inside space-y-1.5 leading-relaxed">
              <li><strong>Starter:</strong> {starterTier?.price} one-time (was {starterTier?.regularPrice}). Running cost discounted 40% to {monthlyRunningCost}/month (was {regularMonthlyRunningCost}/month).</li>
              <li><strong>Business Plus:</strong> {businessPlusTier?.price} one-time (was {businessPlusTier?.regularPrice}). First 3 months running cost free, then {monthlyRunningCost}/month.</li>
              <li><strong>EdgeCare:</strong> {edgeCareTier?.price} one-time (was {edgeCareTier?.regularPrice}). First 6 months running cost free, then {monthlyRunningCost}/month.</li>
              <li><strong>EdgeLab Ultimate:</strong> {ultimateTier?.price} one-time (was {ultimateTier?.regularPrice}). Running cost free for the lifetime of the qualifying service agreement under clear written terms.</li>
              <li><strong>26 December Offer:</strong> Flat 40% OFF for all types of websites — message our concierge directly on WhatsApp to lock your build slot.</li>
            </ul>
          </div>

          {/* Pricing FAQ */}
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-tight">
                Christmas Investment &amp; Service FAQ
              </h2>
              <p className="text-xs text-[#8CF0B9] mt-1">
                Transparent answers on 40% Christmas pricing for all types of websites.
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#102118] border border-[#3BB371]/30 overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full py-4 px-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  >
                    <span className="font-serif font-bold text-sm text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F7D560] transition-transform duration-200 shrink-0 ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openFaq === idx && (
                    <div className="px-6 pb-5 pt-1 text-xs text-[#D6E6DC]/90 leading-relaxed border-t border-white/10">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PricingSectionObserver>
  );
}
