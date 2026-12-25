/**
 * EdgeLab Official Currency & Christmas Campaign Pricing Architecture
 *
 * Provides centralized currency configuration, international USD package pricing,
 * Indian INR package pricing, active Christmas Sale (40% OFF across every plan
 * and monthly running cost + 26 December 50% OFF all-website showcase), and Intl.NumberFormat utilities.
 */

export const SUPPORTED_CURRENCIES = ['USD', 'INR'] as const;
export type Currency = typeof SUPPORTED_CURRENCIES[number];

export const DEFAULT_CURRENCY: Currency = 'USD';

/**
 * EdgeLab Christmas Sale Configuration
 * - 40% OFF every package & monthly running cost across the entire website
 * - Featured 50% OFF all website types banner highlight for 26 December
 */
export const CHRISTMAS_SALE = {
  isActive: true,
  discountPercent: 40,
  boxingDayDiscountPercent: 50,
  title: 'EdgeLab Christmas Sale',
  shortBannerTitle: '50% OFF FOR ALL TYPES OF WEBSITES · 26 DECEMBER',
  pricingBannerTitle: '40% OFF ALL PLANS & RUNNING COSTS',
  validUntilLabel: 'Christmas Week Special',
  specialDateLabel: '26 December',
  endDateIso: '2026-12-27T23:59:59+05:30',
} as const;

/**
 * Regular International USD Package Pricing
 */
export const USD_PRICES = {
  starter: 399,
  businessPlus: 899,
  edgeCare: 1499,
  ultimate: 2499,
} as const;

/**
 * Preserved Official Indian INR Package Pricing
 */
export const INR_PRICES = {
  starter: 4999,
  businessPlus: 14999,
  edgeCare: 24999,
  ultimate: 37999,
} as const;

/**
 * Reference Crossed-out Prices
 */
export const USD_REFERENCE_PRICES = {
  starter: 499,
  businessPlus: null,
  edgeCare: 1699,
  ultimate: 2799,
} as const;

export const INR_REFERENCE_PRICES = {
  starter: 5999,
  businessPlus: null,
  edgeCare: 25999,
  ultimate: 39999,
} as const;

/**
 * Monthly Standard Running / Maintenance Costs
 */
export const MONTHLY_RUNNING_COSTS = {
  USD: 25,
  INR: 1699,
} as const;

/**
 * EdgeLab Agency 18% Cloudflare Workers Free Campaign Promotion
 */
export const CLOUDFLARE_PROMO_DISCOUNT_PERCENT = 18;

export const CLOUDFLARE_QUALIFYING_THRESHOLDS = {
  USD: 500,
  INR: 9000,
} as const;

/**
 * Configurable exchange rate for ancillary conversions
 */
export const CONFIGURABLE_EXCHANGE_RATE_USD_TO_INR = 85;

/**
 * Applies a percentage discount cleanly to 2 decimal places.
 */
export function applyPercentageDiscount(amount: number, percent: number): number {
  return Number((amount * ((100 - percent) / 100)).toFixed(2));
}

/**
 * Formats monetary amounts using the ECMAScript Internationalization API (Intl.NumberFormat).
 * Supports standard US currency formatting ($399, $239.40) and official Indian digit grouping (₹4,999, ₹2,999.40).
 */
export function formatCurrency(
  amount: number,
  currency: Currency = 'USD',
  options?: {
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
  }
): string {
  const hasDecimals = amount % 1 !== 0;
  const minDigits = options?.minimumFractionDigits ?? (hasDecimals ? 2 : 0);
  const maxDigits = options?.maximumFractionDigits ?? (hasDecimals ? 2 : 0);

  if (currency === 'INR') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: minDigits,
      maximumFractionDigits: maxDigits,
    }).format(amount);
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: minDigits,
    maximumFractionDigits: maxDigits,
  }).format(amount);
}

/**
 * Computes monthly running / additional cost numbers with 40% Christmas discount.
 */
export function getChristmasMonthlyRunningCost(currency: Currency) {
  const regularRaw = MONTHLY_RUNNING_COSTS[currency];
  const saleRaw = CHRISTMAS_SALE.isActive
    ? applyPercentageDiscount(regularRaw, CHRISTMAS_SALE.discountPercent)
    : regularRaw;
  const savingsRaw = Number((regularRaw - saleRaw).toFixed(2));

  return {
    regularRaw,
    regularFormatted: formatCurrency(regularRaw, currency),
    saleRaw,
    saleFormatted: formatCurrency(saleRaw, currency),
    savingsRaw,
    savingsFormatted: formatCurrency(savingsRaw, currency),
    discountPercent: CHRISTMAS_SALE.discountPercent,
  };
}

/**
 * Computes exact promo numbers for Cloudflare Workers campaign based on currency.
 */
export function getCloudflarePromo(currency: Currency) {
  const base = currency === 'USD' ? USD_PRICES.businessPlus : INR_PRICES.businessPlus;
  const discountAmount = Number((base * (CLOUDFLARE_PROMO_DISCOUNT_PERCENT / 100)).toFixed(2));
  const discountedPrice = Number((base - discountAmount).toFixed(2));
  const qualifyingThreshold = CLOUDFLARE_QUALIFYING_THRESHOLDS[currency];
  const christmasPrice = applyPercentageDiscount(base, CHRISTMAS_SALE.discountPercent);
  const christmasSavings = Number((base - christmasPrice).toFixed(2));

  return {
    base,
    baseFormatted: formatCurrency(base, currency),
    discountAmount,
    discountAmountFormatted: formatCurrency(discountAmount, currency),
    discountedPrice,
    discountedPriceFormatted: formatCurrency(discountedPrice, currency),
    christmasPrice,
    christmasPriceFormatted: formatCurrency(christmasPrice, currency),
    christmasSavingsFormatted: formatCurrency(christmasSavings, currency),
    qualifyingThreshold,
    qualifyingThresholdFormatted: formatCurrency(qualifyingThreshold, currency),
    percent: CLOUDFLARE_PROMO_DISCOUNT_PERCENT,
  };
}

export interface PricingTierData {
  id: 'starter' | 'business-plus' | 'edgecare' | 'ultimate';
  name: string;
  rawPrice: number;
  price: string;
  regularRawPrice: number;
  regularPrice: string;
  saleSavings: string;
  saleDiscountPercent: number;
  referencePrice: string | null;
  period: string;
  tagline: string;
  description: string;
  runningCost: string;
  runningCostBenefit: string;
  runningCostRegular: string;
  runningCostSale: string;
  displayRunningCostNote?: string;
  hasFreePeriod: boolean;
  freePeriodMonths?: number | string;
  cloudflareEligible: boolean;
  cloudflareDiscountAmount?: string;
  cloudflareDiscountedPrice?: string;
  highlighted: boolean;
  badge?: string;
  disclosures?: string;
  deliverables: string[];
  features: string[];
  cta: string;
}

/**
 * Returns dynamic, localized package pricing tiers for the selected currency,
 * applying the 40% Christmas Sale across all packages and running costs.
 */
export function getPricingTiers(currency: Currency): PricingTierData[] {
  const isUSD = currency === 'USD';
  const isSale = CHRISTMAS_SALE.isActive;
  const discountPct = isSale ? CHRISTMAS_SALE.discountPercent : 0;
  const promo = getCloudflarePromo(currency);
  const runningInfo = getChristmasMonthlyRunningCost(currency);
  const activeMonthlyFormatted = isSale ? runningInfo.saleFormatted : runningInfo.regularFormatted;
  const regularMonthlyFormatted = runningInfo.regularFormatted;

  const makePrices = (regular: number) => {
    const finalAmount = isSale ? applyPercentageDiscount(regular, discountPct) : regular;
    const savings = Number((regular - finalAmount).toFixed(2));
    return {
      rawPrice: finalAmount,
      price: formatCurrency(finalAmount, currency),
      regularRawPrice: regular,
      regularPrice: formatCurrency(regular, currency),
      saleSavings: formatCurrency(savings, currency),
      saleDiscountPercent: discountPct,
    };
  };

  const starterPrices = makePrices(isUSD ? USD_PRICES.starter : INR_PRICES.starter);
  const businessPlusPrices = makePrices(isUSD ? USD_PRICES.businessPlus : INR_PRICES.businessPlus);
  const edgeCarePrices = makePrices(isUSD ? USD_PRICES.edgeCare : INR_PRICES.edgeCare);
  const ultimatePrices = makePrices(isUSD ? USD_PRICES.ultimate : INR_PRICES.ultimate);

  return [
    {
      id: 'starter',
      name: 'Starter',
      ...starterPrices,
      referencePrice: isSale
        ? starterPrices.regularPrice
        : formatCurrency(isUSD ? USD_REFERENCE_PRICES.starter : INR_REFERENCE_PRICES.starter, currency),
      period: isSale ? 'one-time · 40% OFF' : 'one-time setup',
      tagline: 'Essential online presence package',
      description:
        'Essential digital foundation for businesses establishing a verified, professional online presence.',
      runningCost: isSale
        ? `40% OFF Christmas running cost: ${activeMonthlyFormatted}/month (reg. ${regularMonthlyFormatted}/mo).`
        : `Standard ${regularMonthlyFormatted}/month, according to the agreed service scope.`,
      runningCostBenefit: isSale
        ? `${activeMonthlyFormatted}/mo (40% OFF · reg. ${regularMonthlyFormatted})`
        : `Standard ${regularMonthlyFormatted}/month`,
      runningCostRegular: `${regularMonthlyFormatted}/mo`,
      runningCostSale: `${activeMonthlyFormatted}/mo`,
      displayRunningCostNote: `${starterPrices.price} one-time (was ${starterPrices.regularPrice}). Running cost discounted 40% to ${activeMonthlyFormatted}/month (was ${regularMonthlyFormatted}/mo).`,
      hasFreePeriod: false,
      cloudflareEligible: false,
      highlighted: false,
      badge: isSale ? '40% OFF · CHRISTMAS' : undefined,
      deliverables: [
        'Professional business website',
        'Mobile-first responsive design',
        'Essential business pages & layout',
        'Verified contact information',
        'Direct WhatsApp and social links',
        'Basic SEO setup & meta tags',
        'Production deployment & verification',
        '40% OFF setup & monthly running costs',
      ],
      features: [
        'Professional business website',
        'Mobile-first responsive design',
        'Essential business pages & layout',
        'Verified contact information',
        'Direct WhatsApp and social links',
        'Basic SEO setup & meta tags',
        'Production deployment & verification',
        '40% OFF setup & monthly running costs',
      ],
      cta: 'Claim Starter 40% Off',
    },
    {
      id: 'business-plus',
      name: 'Business Plus',
      ...businessPlusPrices,
      referencePrice: isSale ? businessPlusPrices.regularPrice : null,
      period: isSale ? 'one-time · 40% OFF' : 'one-time setup',
      tagline: 'Custom design with 3 months running cost included',
      description:
        'Comprehensive digital presence for businesses ready to stand out and capture more enquiries.',
      runningCost: isSale
        ? `First 3 months free, then 40% OFF running cost at ${activeMonthlyFormatted}/month (reg. ${regularMonthlyFormatted}/mo).`
        : `First 3 months free. Standard running cost of ${regularMonthlyFormatted}/month begins after the included period.`,
      runningCostBenefit: isSale
        ? `First 3 mo free + ${activeMonthlyFormatted}/mo after`
        : 'First 3 months free running cost',
      runningCostRegular: `${regularMonthlyFormatted}/mo`,
      runningCostSale: `${activeMonthlyFormatted}/mo`,
      displayRunningCostNote: `${businessPlusPrices.price} one-time (was ${businessPlusPrices.regularPrice}). First 3 months of running cost free, then 40% off at ${activeMonthlyFormatted}/month (was ${regularMonthlyFormatted}/mo).`,
      hasFreePeriod: true,
      freePeriodMonths: 3,
      cloudflareEligible: true,
      cloudflareDiscountAmount: promo.discountAmountFormatted,
      cloudflareDiscountedPrice: promo.discountedPriceFormatted,
      highlighted: true,
      badge: isSale ? 'MOST POPULAR · 40% CHRISTMAS OFF' : 'POPULAR & CLOUDFLARE ELIGIBLE',
      deliverables: [
        'Everything included in Starter where applicable',
        'Additional tailored pages and sections',
        'Bespoke custom UI & brand layout',
        'Interactive gallery or service catalogue',
        'Contact and enquiry lead form',
        'Improved SEO & local schema implementation',
        '40% OFF custom features & monthly running cost',
        `Christmas 40% OFF (${businessPlusPrices.price}) beats 18% CF offer (${promo.discountedPriceFormatted})`,
      ],
      features: [
        'Everything included in Starter where applicable',
        'Additional tailored pages and sections',
        'Bespoke custom UI & brand layout',
        'Interactive gallery or service catalogue',
        'Contact and enquiry lead form',
        'Improved SEO & local schema implementation',
        '40% OFF custom features & monthly running cost',
        `Christmas 40% OFF (${businessPlusPrices.price}) beats 18% CF offer (${promo.discountedPriceFormatted})`,
      ],
      cta: 'Claim Business Plus 40% Off',
    },
    {
      id: 'edgecare',
      name: 'EdgeCare',
      ...edgeCarePrices,
      referencePrice: isSale
        ? edgeCarePrices.regularPrice
        : formatCurrency(isUSD ? USD_REFERENCE_PRICES.edgeCare : INR_REFERENCE_PRICES.edgeCare, currency),
      period: isSale ? 'one-time · 40% OFF' : 'one-time setup',
      tagline: 'Extended care with 6 months continuous maintenance',
      description:
        'For businesses that want proactive upkeep, routine monitoring and dependable technical support.',
      runningCost: isSale
        ? `First 6 months free, then 40% OFF running cost at ${activeMonthlyFormatted}/month (reg. ${regularMonthlyFormatted}/mo).`
        : `First 6 months free. Standard running cost of ${regularMonthlyFormatted}/month begins after the included period.`,
      runningCostBenefit: isSale
        ? `First 6 mo free + ${activeMonthlyFormatted}/mo after`
        : 'First 6 months free running cost',
      runningCostRegular: `${regularMonthlyFormatted}/mo`,
      runningCostSale: `${activeMonthlyFormatted}/mo`,
      displayRunningCostNote: `${edgeCarePrices.price} one-time (was ${edgeCarePrices.regularPrice}). First 6 months of running cost free, then 40% off at ${activeMonthlyFormatted}/month (was ${regularMonthlyFormatted}/mo).`,
      hasFreePeriod: true,
      freePeriodMonths: 6,
      cloudflareEligible: false,
      highlighted: false,
      badge: isSale ? '40% OFF · SAVE ' + edgeCarePrices.saleSavings : undefined,
      deliverables: [
        'Everything included in Business Plus where applicable',
        'First 6 months of running cost included',
        'Defined ongoing website maintenance',
        '24/7 uptime & health monitoring',
        'Bug fixes, software updates & patches',
        'Routine speed & performance checks',
        'Defined support allowance & priority response channel',
        '40% OFF extended care & running costs',
      ],
      features: [
        'Everything included in Business Plus where applicable',
        'First 6 months of running cost included',
        'Defined ongoing website maintenance',
        '24/7 uptime & health monitoring',
        'Bug fixes, software updates & patches',
        'Routine speed & performance checks',
        'Defined support allowance & priority response channel',
        '40% OFF extended care & running costs',
      ],
      cta: 'Claim EdgeCare 40% Off',
    },
    {
      id: 'ultimate',
      name: 'EdgeLab Ultimate',
      ...ultimatePrices,
      referencePrice: isSale
        ? ultimatePrices.regularPrice
        : formatCurrency(isUSD ? USD_REFERENCE_PRICES.ultimate : INR_REFERENCE_PRICES.ultimate, currency),
      period: isSale ? 'one-time · 40% OFF' : 'one-time setup',
      tagline: 'Complete digital partner: web, studio media & performance marketing',
      description:
        'Full-spectrum digital transformation covering website, photography, reels and performance marketing.',
      runningCost:
        'Free for the lifetime of the qualifying service agreement, subject to clear written terms. Additional scopes 40% off.',
      runningCostBenefit: 'Free for lifetime + 40% off scopes',
      runningCostRegular: `${regularMonthlyFormatted}/mo`,
      runningCostSale: 'Lifetime Free',
      displayRunningCostNote: `${ultimatePrices.price} one-time (was ${ultimatePrices.regularPrice}). Running cost is free for the lifetime of the qualifying service agreement, plus 40% off all agency scopes.`,
      hasFreePeriod: true,
      freePeriodMonths: 'Lifetime under agreement',
      cloudflareEligible: false,
      highlighted: false,
      badge: isSale ? '40% OFF · SAVE ' + ultimatePrices.saleSavings : undefined,
      disclosures:
        'Meta advertising spend must be paid separately by the client. External expenses (domains, third-party hosting, email services, premium software, paid AI usage) are separate. All EdgeLab agency package fees are 40% off for Christmas.',
      deliverables: [
        'Full bespoke website design and development',
        'Brand and product commercial photography shoot',
        'Reels and short-form video production',
        'Content planning and monthly creative production',
        'Social media creatives and account management',
        'Google Business Profile setup and local SEO support',
        'Performance marketing management & campaign reporting',
        'Website maintenance and priority technical support',
        'Customer acquisition strategy and conversion optimisation',
        'Free running cost for lifetime + 40% off agency fee',
      ],
      features: [
        'Full bespoke website design and development',
        'Brand and product commercial photography shoot',
        'Reels and short-form video production',
        'Content planning and monthly creative production',
        'Social media creatives and account management',
        'Google Business Profile setup and local SEO support',
        'Performance marketing management & campaign reporting',
        'Website maintenance and priority technical support',
        'Customer acquisition strategy and conversion optimisation',
        'Free running cost for lifetime + 40% off agency fee',
      ],
      cta: 'Claim Ultimate 40% Off',
    },
  ];
}
