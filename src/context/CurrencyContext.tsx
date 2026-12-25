'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  Currency,
  DEFAULT_CURRENCY,
  SUPPORTED_CURRENCIES,
  getPricingTiers,
  getCloudflarePromo,
  getChristmasMonthlyRunningCost,
  CHRISTMAS_SALE,
  PricingTierData,
} from '@/config/currency';

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  toggleCurrency: () => void;
  pricingTiers: PricingTierData[];
  cloudflarePromo: ReturnType<typeof getCloudflarePromo>;
  monthlyRunningCost: string;
  regularMonthlyRunningCost: string;
  christmasSale: typeof CHRISTMAS_SALE;
  christmasRunningCost: ReturnType<typeof getChristmasMonthlyRunningCost>;
  isPulsing: boolean;
  hasInteracted: boolean;
  onSwitcherInteract: () => void;
  notifyPricingSectionVisible: () => void;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const STORAGE_KEY = 'edgelab_currency';
const ANIMATION_SESSION_KEY = 'edgelab_currency_animated';
const INTERACTION_SESSION_KEY = 'edgelab_currency_interacted';

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<Currency>(DEFAULT_CURRENCY);
  const [isPulsing, setIsPulsing] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  const pulseTimerRef = useRef<NodeJS.Timeout | null>(null);
  const stopPulseTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hasTriggeredRef = useRef<boolean>(false);

  // Initialize from localStorage safely on client mount
  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const stored = localStorage.getItem(STORAGE_KEY) as Currency | null;
        if (stored && SUPPORTED_CURRENCIES.includes(stored)) {
          setCurrencyState(stored);
        }
        if (sessionStorage.getItem(INTERACTION_SESSION_KEY) === 'true') {
          setHasInteracted(true);
        }
        if (sessionStorage.getItem(ANIMATION_SESSION_KEY) === 'true') {
          hasTriggeredRef.current = true;
        }
      } catch {
        // Storage access blocked or restricted
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const onSwitcherInteract = useCallback(() => {
    setHasInteracted(true);
    setIsPulsing(false);

    if (pulseTimerRef.current) {
      clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = null;
    }
    if (stopPulseTimerRef.current) {
      clearTimeout(stopPulseTimerRef.current);
      stopPulseTimerRef.current = null;
    }

    try {
      sessionStorage.setItem(INTERACTION_SESSION_KEY, 'true');
    } catch {}
  }, []);

  const setCurrency = useCallback(
    (newCurrency: Currency) => {
      onSwitcherInteract();
      setCurrencyState(newCurrency);
      try {
        localStorage.setItem(STORAGE_KEY, newCurrency);
      } catch {}
    },
    [onSwitcherInteract]
  );

  const toggleCurrency = useCallback(() => {
    setCurrency(currency === 'USD' ? 'INR' : 'USD');
  }, [currency, setCurrency]);

  const notifyPricingSectionVisible = useCallback(() => {
    if (hasTriggeredRef.current || hasInteracted) return;

    try {
      if (
        sessionStorage.getItem(INTERACTION_SESSION_KEY) === 'true' ||
        sessionStorage.getItem(ANIMATION_SESSION_KEY) === 'true'
      ) {
        hasTriggeredRef.current = true;
        return;
      }
    } catch {}

    hasTriggeredRef.current = true;
    setIsPulsing(true);

    try {
      sessionStorage.setItem(ANIMATION_SESSION_KEY, 'true');
    } catch {}

    stopPulseTimerRef.current = setTimeout(() => {
      setIsPulsing(false);
    }, 1500);
  }, [hasInteracted]);

  // Trigger initial subtle pulse 2s after load if user hasn't interacted
  useEffect(() => {
    const startTimer = setTimeout(() => {
      if (!hasTriggeredRef.current && !hasInteracted) {
        try {
          if (
            sessionStorage.getItem(INTERACTION_SESSION_KEY) === 'true' ||
            sessionStorage.getItem(ANIMATION_SESSION_KEY) === 'true'
          ) {
            return;
          }
        } catch {}

        hasTriggeredRef.current = true;
        setIsPulsing(true);

        try {
          sessionStorage.setItem(ANIMATION_SESSION_KEY, 'true');
        } catch {}

        stopPulseTimerRef.current = setTimeout(() => {
          setIsPulsing(false);
        }, 1500);
      }
    }, 2000);

    pulseTimerRef.current = startTimer;

    return () => {
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
      if (stopPulseTimerRef.current) clearTimeout(stopPulseTimerRef.current);
    };
  }, [hasInteracted]);

  const pricingTiers = useMemo(() => getPricingTiers(currency), [currency]);
  const cloudflarePromo = useMemo(() => getCloudflarePromo(currency), [currency]);
  const christmasRunningCost = useMemo(
    () => getChristmasMonthlyRunningCost(currency),
    [currency]
  );
  const monthlyRunningCost = CHRISTMAS_SALE.isActive
    ? christmasRunningCost.saleFormatted
    : christmasRunningCost.regularFormatted;
  const regularMonthlyRunningCost = christmasRunningCost.regularFormatted;

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        toggleCurrency,
        pricingTiers,
        cloudflarePromo,
        monthlyRunningCost,
        regularMonthlyRunningCost,
        christmasSale: CHRISTMAS_SALE,
        christmasRunningCost,
        isPulsing,
        hasInteracted,
        onSwitcherInteract,
        notifyPricingSectionVisible,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
