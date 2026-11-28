'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Server,
  Tag,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { getWhatsAppUrl } from '@/config/site';
import { useCurrency } from '@/context/CurrencyContext';
import { useBlackFriday } from '@/context/BlackFridayContext';
import { PricingSectionObserver } from '@/components/ui/PricingSectionObserver';

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [businessPlusCloudflareFree, setBusinessPlusCloudflareFree] = useState<boolean>(false);
  const {
    pricingTiers,
    cloudflarePromo,
    monthlyRunningCost,
    regularMonthlyRunningCost,
    blackFridaySale,
  } = useCurrency();
  const { openIntro } = useBlackFriday();

  const starterTier = pricingTiers.find((t) => t.id === 'starter');
  const businessPlusTier = pricingTiers.find((t) => t.id === 'business-plus');
  const edgeCareTier = pricingTiers.find((t) => t.id === 'edgecare');
  const ultimateTier = pricingTiers.find((t) => t.id === 'ultimate');

  const faqs = [
    {
      q: 'How does the Longest Black Friday Sale (30% OFF till 2 December) work?',
      a: `Every EdgeLab plan — Starter (${starterTier?.price}, reg. ${starterTier?.regularPrice}), Business Plus (${businessPlusTier?.price}, reg. ${businessPlusTier?.regularPrice}), EdgeCare (${edgeCareTier?.price}, reg. ${edgeCareTier?.regularPrice}), and EdgeLab Ultimate (${ultimateTier?.price}, reg. ${ultimateTier?.regularPrice}) — is discounted by 30% through 2 December. *Additional cost included: ongoing monthly running costs (${regularMonthlyRunningCost}/mo -> ${monthlyRunningCost}/mo) and eligible additional custom setup scopes are also reduced by 30%.`,
    },
    {
      q: 'What does "*Additional cost included" mean?',
      a: `Instead of discounting only the base setup fee and charging full price on extras, our 30% Black Friday discount also covers EdgeLab's additional running/maintenance fees (${monthlyRunningCost}/month instead of ${regularMonthlyRunningCost}/month) and eligible additional custom features or integrations agreed in your scope. Third-party pass-through expenses like domain registration or Meta ad spend are billed directly by their respective providers.`,
    },
    {
      q: 'How does the included running cost benefit work with Black Friday pricing?',
      a: `Business Plus includes your first 3 months of running cost free, EdgeCare includes your first 6 months free, and EdgeLab Ultimate includes lifetime running cost under a qualifying written service agreement. After any included free period, the discounted Black Friday running cost of ${monthlyRunningCost}/month (regularly ${regularMonthlyRunningCost}/month) applies according to your agreed scope.`,
    },
    {
      q: 'How does this compare to the 18% Cloudflare Workers Free promotion?',
      a: `During the Longest Black Friday Sale till 2 December, Business Plus is 30% OFF at ${businessPlusTier?.price} (saving ${businessPlusTier?.saleSavings}), which beats the standard 18% Cloudflare Workers Free offer (${cloudflarePromo.discountedPriceFormatted}). You can still run your backend on Cloudflare Workers Free tier (100,000 requests/day) with your 30% Black Friday savings.`,
    },
    {
      q: 'Do I own the website source code and digital assets?',
      a: 'Yes, 100%. We provide clean, hand-written Next.js code with zero proprietary builder lock-in. All photography, video files, and source code belong to your business upon project completion.',
    },
  ];

  return (
    <PricingSectionObserver id="pricing">
      <div className="pt-40 sm:pt-44 pb-24 bg-[#FAF9F6] text-[#212413] min-h-screen relative">
        {/* Warm Editorial Ambient Lighting */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[420px] bg-gradient-to-b from-[#EFE0BA]/50 via-[#F3EDE0]/40 to-transparent rounded-full blur-[130px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Page Header */}
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EDE0] text-[#161513] text-xs font-mono font-bold uppercase tracking-wider mb-4 border border-[#161513]">
              <span className="w-2 h-2 rounded-full bg-[#C43E26] animate-pulse" />
              <span>LONGEST BLACK FRIDAY SALE · TILL 2 DECEMBER</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif text-[#212413] tracking-tight leading-[1.05] mb-6">
              All Plans <span className="italic font-light text-[#C43E26]">30% Off.</span>{' '}
              Clear Value.
            </h1>

            <p className="text-base sm:text-lg text-[#565F45] leading-relaxed font-light">
              Our Longest Black Friday Sale is live till 2 December — every package and additional running cost is highlighted below at 30% off with zero hidden invoices.
            </p>
          </div>

          {/* ── Highlighted Black Friday Sale Manifesto Banner ── */}
          {blackFridaySale.isActive && (
            <div className="mb-14 p-6 sm:p-8 bg-[#F3EDE0] text-[#161513] border-2 border-[#161513] shadow-[10px_10px_0px_#C43E26] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#C43E26] text-[#F3EDE0] font-mono text-xs font-bold uppercase tracking-wider">
                    <Tag className="w-3.5 h-3.5" />
                    <span>30% OFF EVERYTHING</span>
                  </span>
                  <span className="px-3 py-1 bg-[#161513] text-[#E8C067] font-mono text-xs font-bold uppercase tracking-wider">
                    {blackFridaySale.dateRangeLabel} · {blackFridaySale.validUntilLabel}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#161513]">
                  Longest Black Friday Sale till 2 December
                </h2>
                <p className="text-xs sm:text-sm font-mono text-[#2A361B] font-semibold leading-relaxed">
                  {blackFridaySale.additionalCostNote} — Running &amp; maintenance fees discounted 30% from{' '}
                  <span className="line-through text-[#6B6559]">{regularMonthlyRunningCost}/month</span> to{' '}
                  <strong className="text-[#C43E26]">{monthlyRunningCost}/month</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={openIntro}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-[#EFE0BA] border-2 border-[#161513] text-[#161513] text-xs font-mono font-bold transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-[#C43E26]" />
                  <span>Watch Black Friday Film</span>
                </button>
                <a
                  href={getWhatsAppUrl("Hi EdgeLab, I'd like to lock in a 30% Black Friday Sale plan before 2 December.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#C43E26] hover:bg-[#a9331e] text-[#F3EDE0] border-2 border-[#161513] shadow-[4px_4px_0px_#161513] text-xs font-mono font-bold transition-all"
                >
                  <span>Lock In 30% Off</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* 4 Approved Pricing Cards Grid — Highlighted Sale Spotlight */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 items-stretch pt-2">
            {pricingTiers.map((tier) => {
              const isHighlighted = tier.highlighted;
              const isBusinessPlus = tier.id === 'business-plus';

              return (
                <div
                  key={tier.id}
                  className={`p-6 sm:p-7 rounded-3xl flex flex-col justify-between transition-all duration-300 relative ${
                    isHighlighted
                      ? 'bg-[#122311] text-white border-2 border-[#C43E26] ring-4 ring-[#C43E26]/15 shadow-[0_24px_60px_rgba(18,35,17,0.28)] lg:scale-[1.03] z-10'
                      : 'bg-white border-2 border-[#161513]/15 hover:border-[#C43E26] shadow-[0_12px_30px_rgba(22,21,19,0.06)] hover:shadow-xl'
                  }`}
                >
                  {/* Highlighted Sale Badge */}
                  {tier.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm whitespace-nowrap border ${
                        isHighlighted
                          ? 'bg-[#C43E26] text-[#F3EDE0] border-[#161513]'
                          : 'bg-[#F3EDE0] text-[#C43E26] border-[#C43E26]'
                      }`}
                    >
                      {tier.badge}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-3 pt-1">
                      <span
                        className={`text-xs font-mono font-bold uppercase tracking-wider ${
                          isHighlighted ? 'text-[#E8C067]' : 'text-[#212413]'
                        }`}
                      >
                        {tier.name}
                      </span>
                      <span
                        className={`text-[11px] font-mono font-bold ${
                          isHighlighted ? 'text-[#B6BBD9]' : 'text-[#C43E26]'
                        }`}
                      >
                        {tier.period}
                      </span>
                    </div>

                    {/* Highlighted Price Callout Box */}
                    <div
                      className={`mb-4 p-4 rounded-2xl border ${
                        isHighlighted
                          ? 'bg-[#1a3118] border-[#AD8820]/50'
                          : 'bg-[#F3EDE0]/80 border-[#161513]/15'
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
                          You save {tier.saleSavings}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] ${
                            isHighlighted ? 'bg-[#C43E26] text-white' : 'bg-[#161513] text-[#F3EDE0]'
                          }`}
                        >
                          30% OFF
                        </span>
                      </div>

                      {/* Running Cost Benefit Pill */}
                      <div
                        className={`mt-2.5 py-1.5 px-2.5 rounded-lg text-[11px] font-mono ${
                          isHighlighted
                            ? 'bg-[#122311] text-[#E8C067] border border-[#AD8820]/40'
                            : 'bg-white text-[#212413] border border-[#161513]/15'
                        }`}
                      >
                        Running Cost: <strong>{tier.runningCostBenefit}</strong>
                      </div>

                      {/* Interactive Cloudflare Workers Free Architecture Note for Business Plus */}
                      {isBusinessPlus && (
                        <div className="mt-3 p-3 rounded-xl bg-[#122311] border border-[#444F24] text-xs">
                          <label className="flex items-start gap-2.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={businessPlusCloudflareFree}
                              onChange={(e) => setBusinessPlusCloudflareFree(e.target.checked)}
                              className="mt-0.5 rounded accent-[#E8C067] cursor-pointer"
                            />
                            <span className="text-[11px] text-[#B6BBD9]">
                              Include <strong>Cloudflare Workers Free</strong> backend architecture (Black Friday 30% OFF at <strong>{tier.price}</strong> already beats standard 18% CF rate {tier.cloudflareDiscountedPrice})
                            </span>
                          </label>
                          {businessPlusCloudflareFree && (
                            <div className="mt-2 text-[10px] text-[#E8C067] font-mono">
                              Workers Free selected · Max 30% Black Friday price ({tier.price}) applied!
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <p
                      className={`text-xs mb-6 leading-relaxed font-light ${
                        isHighlighted ? 'text-[#B6BBD9]' : 'text-[#565F45]'
                      }`}
                    >
                      {tier.description}
                    </p>

                    {/* Deliverables */}
                    <div
                      className={`space-y-2.5 pt-4 border-t mb-8 ${
                        isHighlighted ? 'border-[#444F24]' : 'border-[#E4E8DE]'
                      }`}
                    >
                      {tier.deliverables.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs">
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              isHighlighted ? 'text-[#E8C067]' : 'text-[#C43E26]'
                            }`}
                          />
                          <span className={isHighlighted ? 'text-[#E4E8DE]' : 'text-[#212413]'}>
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <a
                      href={getWhatsAppUrl(
                        `Hi EdgeLab, I'd like to book the ${tier.name} package at 30% OFF (${tier.price}, reg. ${tier.regularPrice}) under the Longest Black Friday Sale till 2 Dec (*additional cost included).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full min-h-[46px] inline-flex items-center justify-center py-3.5 px-4 rounded-xl text-xs font-bold font-mono text-center transition-all shadow-xs active:scale-[0.98] ${
                        isHighlighted
                          ? 'bg-[#C43E26] hover:bg-[#a9331e] text-[#F3EDE0] border border-[#161513]'
                          : 'bg-[#161513] hover:bg-[#2A361B] text-[#F3EDE0] border border-[#161513]'
                      }`}
                    >
                      <span>{tier.cta} →</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cloudflare Calculator Promotional Banner */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#122311] text-white border border-[#444F24] mb-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#AD8820]">
                <Server className="w-4 h-4 text-[#F6821F]" />
                <span>CLOUDFLARE WORKERS CAMPAIGN + BLACK FRIDAY 30% OFF</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif text-white">
                Want to see if your backend can run on Cloudflare Workers Free?
              </h3>
              <p className="text-xs sm:text-sm text-[#B6BBD9] font-light">
                Use our interactive calculator to estimate daily backend requests. Until 2 December, Business Plus carries our maximum 30% Black Friday savings ({businessPlusTier?.price} instead of {businessPlusTier?.regularPrice}).
              </p>
            </div>

            <Link
              href="/cloudflare-workers-calculator"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-full bg-[#444F24] hover:bg-[#52602c] text-white text-xs font-bold tracking-wide transition-all shrink-0 border border-[#52602c] active:scale-[0.98]"
            >
              <span>Launch Cloudflare Calculator</span>
              <ArrowRight className="w-4 h-4 text-[#B6BBD9]" />
            </Link>
          </div>

          {/* Pricing Terms & Disclosures */}
          <div className="p-6 rounded-3xl bg-[#F3EDE0] border-2 border-[#161513] mb-16 text-xs text-[#161513] space-y-2.5 shadow-[6px_6px_0px_#161513]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C43E26]" />
              <h4 className="font-serif font-bold text-base text-[#161513]">
                Longest Black Friday Pricing Conditions (Valid Till 2 December):
              </h4>
            </div>
            <ul className="list-disc list-inside space-y-1.5 leading-relaxed font-mono text-[11px] sm:text-xs">
              <li>
                <strong>Starter:</strong> {starterTier?.price} one-time (reg. {starterTier?.regularPrice}, 30% OFF). Running &amp; additional cost is discounted 30% to {monthlyRunningCost}/month (reg. {regularMonthlyRunningCost}/mo).
              </li>
              <li>
                <strong>Business Plus:</strong> {businessPlusTier?.price} one-time (reg. {businessPlusTier?.regularPrice}, 30% OFF). First 3 months of running cost included free, then 30% off at {monthlyRunningCost}/month.
              </li>
              <li>
                <strong>EdgeCare:</strong> {edgeCareTier?.price} one-time (reg. {edgeCareTier?.regularPrice}, 30% OFF). First 6 months of running cost included free, then 30% off at {monthlyRunningCost}/month.
              </li>
              <li>
                <strong>EdgeLab Ultimate:</strong> {ultimateTier?.price} one-time (reg. {ultimateTier?.regularPrice}, 30% OFF). Running cost is free for the lifetime of the qualifying service agreement. *Additional EdgeLab agency costs included in 30% discount; third-party pass-throughs (Meta ad spend, domains, external APIs) are paid directly to providers.
              </li>
            </ul>
          </div>

          {/* Pricing FAQ */}
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-serif text-[#212413] tracking-tight">
                Black Friday &amp; Investment FAQ
              </h2>
              <p className="text-xs text-[#565F45] mt-1">
                Transparent answers on the 30% discount, included additional costs, and project ownership.
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#E4E8DE] overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full py-4 px-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  >
                    <span className="font-serif font-bold text-sm text-[#212413]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#565F45] transition-transform duration-200 shrink-0 ${
                        openFaq === idx ? 'rotate-180 text-[#C43E26]' : ''
                      }`}
                    />
                  </button>

                  {openFaq === idx && (
                    <div className="px-6 pb-5 pt-1 text-xs text-[#565F45] leading-relaxed border-t border-[#E4E8DE]">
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
