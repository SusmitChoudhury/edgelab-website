'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandLogo } from '../ui/BrandLogo';
import { CurrencySwitcher } from '../ui/CurrencySwitcher';
import { NAVIGATION_LINKS, getWhatsAppUrl, CONTACT } from '@/config/site';
import { MessageSquare, ArrowRight, Menu, X, Phone, Snowflake } from 'lucide-react';
import { ChristmasStringLights } from '../christmas/ChristmasDecorations';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  // Close mobile menu on route change
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobileMenuOpen(false);
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B1D13]/95 backdrop-blur-xl border-b border-[#3BB371]/35 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
            : 'bg-[#0B1D13]/92 backdrop-blur-md border-b border-[#3BB371]/25 py-3.5 sm:py-4'
        }`}
      >
        {/* Subtle Holiday Garland Trim along Top Viewport Edge */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#C8282E] via-[#F7D560] to-[#3BB371] opacity-85"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* ── Left Zone: Brand Logo ── */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <BrandLogo size="md" href="/" withTagline={false} theme="dark" priority />
              <span className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#C8282E]/90 border border-[#F7D560]/40 text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                <Snowflake className="w-2.5 h-2.5 text-[#F7D560]" />
                <span>40% OFF</span>
              </span>
            </div>

            {/* ── Center Zone: Desktop Navigation (>= 1024px) ── */}
            <nav
              className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 flex-1 mx-2"
              aria-label="Main Navigation"
            >
              {NAVIGATION_LINKS.map((link) => {
                const isActive = pathname === link.href;
                const isPricing = link.href === '/pricing';
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-[13px] xl:text-sm font-semibold transition-all tracking-tight relative py-1 px-1 whitespace-nowrap group inline-flex items-center gap-1.5 ${
                      isActive ? 'text-white' : 'text-[#D6E6DC] hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isPricing && (
                      <span className="px-1.5 py-0.5 rounded-full bg-[#C8282E] text-[9px] font-mono font-bold text-white leading-none">
                        -40%
                      </span>
                    )}
                    <span
                      className={`absolute bottom-0 left-1 right-1 h-0.5 bg-[#F7D560] transition-all duration-300 rounded-full ${
                        isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* ── Right Zone: Actions (Desktop >= 1024px) ── */}
            <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 flex-shrink-0">
              {/* Global Currency Switcher */}
              <CurrencySwitcher size="sm" />

              {/* Quick WhatsApp Link */}
              <a
                href={getWhatsAppUrl("Hi EdgeLab, I'd like to claim the 40% Christmas Sale for all types of websites.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Direct WhatsApp Consultation"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-semibold text-[#D6E6DC] hover:text-white bg-[#143322] hover:bg-[#1B462E] border border-[#3BB371]/35 rounded-full transition-all whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#F7D560]" />
                <span>WhatsApp</span>
              </a>

              {/* Primary Christmas CTA */}
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-5 xl:px-6 py-2.5 text-xs xl:text-sm font-bold text-white bg-[#C8282E] hover:bg-[#b02026] rounded-full shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5 whitespace-nowrap group border border-[#F7D560]/40"
              >
                <span>Claim 40% Off</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 text-[#F7D560]" />
              </Link>
            </div>

            {/* ── Mobile / Tablet Zone (< 1024px) ── */}
            <div className="flex lg:hidden items-center gap-2 flex-shrink-0">
              {/* Mobile Header Currency Switcher */}
              <CurrencySwitcher size="sm" />

              {/* Quick Festive CTA */}
              <Link
                href="/pricing"
                className="px-3 py-1.5 text-xs font-bold text-white bg-[#C8282E] border border-[#F7D560]/40 rounded-full shadow-xs whitespace-nowrap"
              >
                40% Off
              </Link>

              {/* Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-white hover:text-[#F7D560] focus:outline-none rounded-lg"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile / Tablet Full-Screen Drawer (< 1024px) ── */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-full h-[calc(100dvh-100%)] bg-[#0B1810]/98 backdrop-blur-2xl border-t border-white/10 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto z-50 animate-fadeIn pb-28">
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
                <BrandLogo size="sm" href="/" withTagline={false} theme="dark" />
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C8282E] text-[10px] font-mono uppercase tracking-wider text-white font-bold">
                  Christmas 40% Off
                </span>
              </div>

              {/* Mobile Drawer Currency Switcher Row */}
              <div className="flex items-center justify-between py-2 px-3 mb-2 rounded-xl bg-white/5 border border-white/10">
                <span className="text-xs font-mono text-[#D6E6DC] font-medium">Select Currency:</span>
                <CurrencySwitcher size="sm" />
              </div>

              <div className="text-[11px] uppercase tracking-widest text-[#F7D560] font-mono mb-2 font-bold flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F7D560] animate-pulse" />
                <span>Navigation Menu</span>
              </div>
              {NAVIGATION_LINKS.map((link) => {
                const isActive = pathname === link.href;
                const isCalculator = link.href === '/cloudflare-workers-calculator';
                const isPricing = link.href === '/pricing';
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between text-lg font-sans font-bold py-3 px-3 rounded-xl border border-transparent transition-all ${
                      isActive
                        ? 'text-white bg-[#13291C] border-[#3BB371]/30'
                        : 'text-gray-200 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#F7D560]" />}
                      <span>{link.name}</span>
                    </div>
                    {isPricing && (
                      <span className="px-2 py-0.5 rounded-full bg-[#C8282E] text-white text-[10px] font-mono font-bold tracking-wider uppercase">
                        40% OFF
                      </span>
                    )}
                    {isCalculator && (
                      <span className="px-2 py-0.5 rounded-full bg-[#F6821F] text-white text-[10px] font-mono font-bold tracking-wider uppercase">
                        18% OFF
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="pt-6 space-y-3 pb-6 border-t border-white/10">
              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-white bg-[#C8282E] hover:bg-[#b02026] rounded-xl shadow-md transition-all border border-[#F7D560]/40"
              >
                <span>Claim 40% Christmas Discount</span>
                <ArrowRight className="w-4 h-4 text-[#F7D560]" />
              </Link>

              <a
                href={getWhatsAppUrl("Hi EdgeLab, I want to claim the Christmas 40% off offer for all types of websites.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-mono font-medium text-white bg-[#142B1E] border border-[#3BB371]/30 rounded-xl hover:bg-[#1a3a28] transition-all"
              >
                <MessageSquare className="w-4 h-4 text-[#F7D560]" />
                <span>Talk on WhatsApp</span>
              </a>

              <div className="flex items-center justify-center gap-4 pt-2 text-xs font-mono text-[#D6E6DC]">
                <a href={`tel:${CONTACT.phoneRaw}`} className="flex items-center gap-1 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-[#F7D560]" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
                <span>•</span>
                <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {CONTACT.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        )}
        {/* Draped Christmas Fairy String Lights Hanging Along Header Edge */}
        <ChristmasStringLights
          variant="navbar"
          bulbCount={28}
          className="absolute top-full left-0 right-0 h-5 sm:h-6 opacity-95"
        />
      </header>

      {/* ── Mobile Sticky Bottom Conversion Bar (< 768px, outside backdrop-filter header) ── */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B1810]/95 backdrop-blur-xl border-t border-[#3BB371]/30 px-4 py-2.5 flex items-center justify-between gap-3 shadow-[0_-10px_25px_rgba(0,0,0,0.45)] pb-safe"
        aria-label="Mobile Quick Action Bar"
      >
        <a
          href={getWhatsAppUrl("Hi EdgeLab, I'd like to claim the 40% Christmas discount.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-full bg-[#13291C] border border-[#3BB371]/35 text-white text-xs font-mono font-semibold active:scale-95 transition-all shadow-xs"
        >
          <MessageSquare className="w-4 h-4 text-[#F7D560]" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/pricing"
          className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-3 rounded-full bg-[#C8282E] border border-[#F7D560]/40 text-white text-xs font-bold active:scale-95 transition-all shadow-md"
        >
          <span>40% Off Plans</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#F7D560]" />
        </Link>
      </div>
    </>
  );
};
