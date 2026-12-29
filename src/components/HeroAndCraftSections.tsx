import React from 'react';
import { ArrowUpRight, ChevronsRight, Instagram, Phone } from 'lucide-react';
import { BUSINESS, SITE_IMAGES } from '../data/pinoyLomihanData';
import {
  CurlyLoopArrow,
  HeroOrganicTexture,
  OrbitalEmblem,
  PinoyWordmark,
} from './BrandOrnaments';

interface HeroAndCraftSectionsProps {
  onOpenMenu: () => void;
}

export const HeroAndCraftSections: React.FC<HeroAndCraftSectionsProps> = ({
  onOpenMenu,
}) => {
  return (
    <>
      {/* SECTION 1: CREAM HERO WITH HUGE SERIF + RED SCRIPT HEADLINE & FILIPINO LOMI PHOTO */}
      <section className="hero-cream-canvas relative overflow-hidden">
        <HeroOrganicTexture />

        {/* Minimalist 3-Zone Editorial Top Navigation Bar */}
        <header className="relative z-30 mx-auto flex max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-5 py-5 sm:px-10 lg:px-14 lg:py-8">
          {/* Zone 1: Menu Trigger (Mobile/Tablet) + Clean Section Links (Desktop) */}
          <div className="flex items-center gap-6 shrink-0">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open navigation menu"
              className="group flex h-11 w-11 flex-col items-start justify-center gap-[5px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B80F12] cursor-pointer shrink-0 lg:hidden"
            >
              <span className="block h-[1.5px] w-8 bg-[#1A1A1A] transition-transform duration-200 group-hover:translate-x-0.5" />
              <span className="block h-[1.5px] w-8 bg-[#1A1A1A]" />
              <span className="block h-[1.5px] w-8 bg-[#1A1A1A] transition-transform duration-200 group-hover:-translate-x-0.5" />
            </button>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-6 text-[12px] font-medium uppercase tracking-[0.08em] text-[#1A1A1A]"
            >
              <a
                href="#menu"
                className="hover:text-[#B80F12] transition-colors whitespace-nowrap shrink-0"
              >
                Menu
              </a>
              <a
                href="#about"
                className="hover:text-[#B80F12] transition-colors whitespace-nowrap shrink-0"
              >
                About
              </a>
              <a
                href="#visit"
                className="hover:text-[#B80F12] transition-colors whitespace-nowrap shrink-0"
              >
                Visit
              </a>
              <a
                href="#contact"
                className="hover:text-[#B80F12] transition-colors whitespace-nowrap shrink-0"
              >
                Contact
              </a>
            </nav>
          </div>

          {/* Zone 2: Centered Brand Wordmark */}
          <a
            href="#top"
            className="text-[#B80F12] text-lg sm:text-2xl tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B80F12]"
            aria-label={BUSINESS.legalName}
          >
            <PinoyWordmark scriptClassName="text-[1.42em] translate-y-[0.04em]" />
          </a>

          {/* Zone 3: Single Primary Action — Call to Order */}
          <div className="flex items-center justify-end shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-[40px] sm:min-h-[42px] items-center gap-2 rounded-[4px] bg-[#B80F12] px-3.5 sm:px-5 py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#990B0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B80F12]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              <span className="hidden sm:inline">Call to Order</span>
              <span className="sm:hidden">Call</span>
            </a>
          </div>
        </header>

        {/* Hero Main Composition */}
        <div
          id="top"
          className="relative z-20 mx-auto max-w-[1440px] px-5 pb-12 pt-4 sm:px-10 sm:pb-16 lg:px-14 lg:pb-20 lg:pt-6"
        >
          {/* Monumental Centered Slogan Headline */}
          <div className="relative z-10 mx-auto text-center">
            <h1 className="font-editorial text-[#0E0E0E] text-[clamp(2rem,7.2vw,6.8rem)] leading-[0.88] tracking-[-0.03em] select-none">
              <span className="block">
                <span className="font-script-accent text-[#B80F12] text-[1.24em] -mr-[0.06em] translate-y-[0.04em]">
                  P
                </span>
                ANLASANG PINOY
              </span>
              <span className="block mt-1 sm:mt-2">
                AT PANGMASANG{' '}
                <span className="font-script-accent text-[#B80F12] text-[1.24em] -mr-[0.05em] translate-y-[0.05em]">
                  P
                </span>
                RESYO
              </span>
            </h1>
          </div>

          {/* Foreground Overlapping Steaming Filipino Lomi Bowl */}
          <div className="relative z-20 mx-auto -mt-3 sm:-mt-8 md:-mt-12 lg:-mt-16 flex justify-center">
            <div className="relative w-[78%] max-w-[520px] sm:w-[58%] md:w-[46%] lg:w-[40%]">
              <img
                src={SITE_IMAGES.heroLomi}
                alt="Steaming ceramic bowl of Filipino Lomi topped with crispy chicharon, sliced egg, scallions, and calamansi"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.dataset.fallbackApplied === '1') return;
                  img.dataset.fallbackApplied = '1';
                  img.src = SITE_IMAGES.fallbackDish;
                }}
                className="w-full h-auto object-contain drop-shadow-[0_26px_32px_rgba(38,20,8,0.24)] transition-transform duration-500 ease-out hover:scale-[1.015]"
              />
            </div>
          </div>

          {/* Bottom Left Subline & CTAs | Bottom Right Script Accent */}
          <div className="relative z-30 mt-6 sm:-mt-10 md:-mt-14 lg:-mt-20 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            {/* Bottom-Left Subline & Working Call / Instagram CTAs */}
            <div className="max-w-[330px]">
              <p className="text-[12px] sm:text-[13px] leading-[1.6] text-[#2D2A26]">
                <strong className="font-semibold text-[#0E0E0E]">
                  Filipino Restaurant &amp; Bakery — Sharjah
                </strong>
                <br />
                {BUSINESS.hours} · {BUSINESS.sharjahAddress}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[4px] bg-[#B80F12] px-4 sm:px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#990B0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B80F12]"
                >
                  <span>Call {BUSINESS.phoneDisplay}</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/60">
                    <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                  </span>
                </a>

                <a
                  href={BUSINESS.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#0E0E0E]/25 bg-white/70 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0E0E0E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
                >
                  <Instagram className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Bottom-Right Looping Arrow & Crimson Script Callout */}
            <div className="flex flex-col items-end self-end pr-2 sm:pr-4 lg:pr-8">
              <CurlyLoopArrow className="h-14 w-14 sm:h-16 sm:w-16 -translate-x-4 translate-y-1" />
              <div className="font-script-accent text-[#B80F12] text-right text-[2rem] sm:text-[2.45rem] lg:text-[2.8rem] leading-[0.88] mt-1">
                <span className="block -translate-x-3">Panlasang</span>
                <span className="block">Pinoy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHITE CRAFTED SECTION WITH RED 100% PINOY */}
      <section
        id="about"
        className="bg-white text-[#0E0E0E] py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          {/* Top 2-Column Split */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Headline with Exact Asymmetric Indentation */}
            <div className="lg:col-span-7">
              <h2 className="font-editorial text-[#0E0E0E] text-[clamp(2.2rem,5vw,4.6rem)] leading-[0.93]">
                <span className="block">FILIPINO</span>
                <span className="block pl-6 sm:pl-14 lg:pl-20">
                  RESTAURANT &amp; B
                  <span className="font-script-accent text-[#B80F12] text-[1.22em] -mx-[0.06em] translate-y-[0.04em]">
                    A
                  </span>
                  KERY
                </span>
                <span className="block">EVERY DAY.</span>
              </h2>
            </div>

            {/* Right Factual Overview & Black CTA Button */}
            <div className="lg:col-span-4 lg:col-start-9 lg:pt-2">
              <p className="text-[13px] sm:text-[14px] leading-[1.65] text-[#4A4640] max-w-[350px]">
                {BUSINESS.legalName} serves Filipino dishes along with freshly baked
                Filipino breads &amp; coffee. Visit us at {BUSINESS.sharjahAddress},
                or at our {BUSINESS.otherBranch} — {BUSINESS.hours.toLowerCase()}.
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-6 inline-flex min-h-[44px] items-center gap-4 rounded-[4px] bg-[#0E0E0E] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B80F12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E0E0E]"
              >
                <span>Call to Order</span>
                <ChevronsRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Bottom 3-Column Architectural Strip */}
          <div className="mt-16 sm:mt-20 lg:mt-24 grid grid-cols-1 gap-10 sm:grid-cols-12 sm:items-end">
            {/* Left: Orbital Emblem + Factual Offerings & Branches */}
            <div className="sm:col-span-4 flex flex-col items-start gap-4">
              <OrbitalEmblem className="h-16 w-14 text-[#1A1A1A]" strokeWidth={1.1} />
              <p className="pl-4 sm:pl-10 text-[12px] leading-[1.55] text-[#57534E] max-w-[240px]">
                Filipino Breads &amp; Coffee · Al Majaz 2, Sharjah &amp; Fujairah Branch
              </p>
            </div>

            {/* Center: Calligraphic Panlasang Pinoy */}
            <div className="sm:col-span-4 flex sm:justify-center sm:pb-6">
              <div className="font-script-accent text-[#1A1A1A] text-[2rem] sm:text-[2.25rem] leading-[0.88] text-left sm:text-center">
                <span className="block">Panlasang</span>
                <span className="block pl-4">Pinoy</span>
              </div>
            </div>

            {/* Right: Giant Red 100% PINOY */}
            <div className="sm:col-span-4 lg:col-start-9 flex flex-col items-start">
              <div className="font-editorial tabular-nums text-[#B80F12] text-[clamp(3.75rem,6.8vw,6.2rem)] leading-[0.84] tracking-[-0.03em]">
                100%
              </div>
              <div className="mt-2.5 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0E0E0E]">
                Pinoy · Pangmasang Presyo
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
