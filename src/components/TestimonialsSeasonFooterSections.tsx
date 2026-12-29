import React from 'react';
import {
  ArrowUpRight,
  ChevronsRight,
  Instagram,
  Mail,
  Phone,
} from 'lucide-react';
import { BUSINESS, SITE_IMAGES } from '../data/pinoyLomihanData';
import { OrbitalEmblem, PinoyWordmark } from './BrandOrnaments';

export const TestimonialsSeasonFooterSections: React.FC = () => {
  return (
    <>
      {/* SECTION 5: 134 GOOGLE REVIEWS COMMUNITY SECTION (EXACT TESTIMONIALS LAYOUT, ZERO INVENTED QUOTES) */}
      <section
        id="reviews"
        className="bg-[#F8F5F0] text-[#0E0E0E] pt-16 sm:pt-24 lg:pt-28 pb-16 sm:pb-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          {/* Header Split: Script Accent + Orbital Left | Giant Serif Headline Right */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="font-script-accent text-[#1A1A1A] text-[2rem] sm:text-[2.35rem] leading-[0.86]">
                <span className="block">Sharjah &amp;</span>
                <span className="block pl-6">Fujairah</span>
              </div>

              <div className="flex items-start gap-4 pl-6 sm:pl-24 lg:pl-32">
                <OrbitalEmblem
                  className="h-14 w-12 text-[#1A1A1A] shrink-0"
                  strokeWidth={1.1}
                />
                <p className="pt-4 text-[11px] sm:text-[12px] leading-[1.55] text-[#66615B] max-w-[200px]">
                  {BUSINESS.legalName} · {BUSINESS.hours}.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <h2 className="font-editorial text-[#0E0E0E] text-[clamp(2.25rem,4.7vw,4.35rem)] leading-[0.93]">
                <span className="block tabular-nums">
                  {BUSINESS.googleReviewCount} GOO
                  <span className="font-script-accent text-[#B80F12] text-[1.24em] -mx-[0.06em] translate-y-[0.05em]">
                    G
                  </span>
                  LE
                </span>
                <span className="block pl-6 sm:pl-14 lg:pl-20">
                  REVIEWS FROM
                </span>
                <span className="block">OUR GUESTS.</span>
              </h2>
            </div>
          </div>

          {/* Hairline-Divided Asymmetric Editorial Grid — Facts Only, No Invented Quotes */}
          <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 border-t border-[#E8E2D9]">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-7 lg:border-r border-[#E8E2D9]">
              {/* Top-Left Cell */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 py-8 sm:py-10 lg:pr-10 border-b border-[#E8E2D9]">
                <div className="sm:col-span-5">
                  <div className="aspect-square overflow-hidden rounded-[6px] bg-[#EAE4DA]">
                    <img
                      src={SITE_IMAGES.diningSpread}
                      alt="Filipino restaurant table spread with grilled chicken inasal, palabok, steamed rice, and calamansi"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.dataset.fallbackApplied === '1') return;
                        img.dataset.fallbackApplied = '1';
                        img.src = SITE_IMAGES.fallbackDish;
                      }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-[11px] text-[#78726A]">
                    (Chicken Inasal &amp; Palabok)
                  </p>
                </div>

                <div className="sm:col-span-7 flex flex-col justify-start pt-1">
                  <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#1A1A1A] max-w-[330px]">
                    Backed by {BUSINESS.googleReviewCount} Google reviews, visit us
                    in Al Majaz 2, Sharjah or our {BUSINESS.otherBranch} for lomi,
                    chicken inasal, palabok, lugaw, halo-halo, and Filipino breads
                    &amp; coffee.
                  </p>
                  <div className="mt-5 font-editorial tabular-nums text-[1.05rem] sm:text-[1.15rem] tracking-[0.01em] text-[#0E0E0E]">
                    — {BUSINESS.googleReviewCount} GOOGLE REVIEWS
                  </div>
                </div>
              </div>

              {/* Bottom-Left Cell */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 py-8 sm:py-10 lg:pr-10 border-b lg:border-b-0 border-[#E8E2D9]">
                <div className="sm:col-span-5">
                  <div className="aspect-square overflow-hidden rounded-[6px] bg-[#EAE4DA]">
                    <img
                      src={SITE_IMAGES.diningHaloHalo}
                      alt="Tall glass of Filipino Halo-Halo dessert topped with ube ice cream and leche flan"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.dataset.fallbackApplied === '1') return;
                        img.dataset.fallbackApplied = '1';
                        img.src = SITE_IMAGES.fallbackDish;
                      }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 text-[11px] text-[#78726A]">
                    (Halo-Halo)
                  </p>
                </div>

                <div className="sm:col-span-7 flex flex-col justify-start pt-1">
                  <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#1A1A1A] max-w-[330px]">
                    Dine in with family, book a Boodle Feast + 2 hours videoke, or
                    call ahead for party trays and catering.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-[4px] bg-[#B80F12] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white whitespace-nowrap hover:bg-[#990B0E] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call {BUSINESS.phoneDisplay}</span>
                    </a>
                    <a
                      href={BUSINESS.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-[4px] border border-[#0E0E0E]/25 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0E0E0E] whitespace-nowrap hover:bg-[#0E0E0E] hover:text-white transition-colors"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span>{BUSINESS.instagramHandle}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              {/* Top-Right Wide Photo */}
              <div className="py-8 sm:py-10 lg:pl-10 border-b border-[#E8E2D9]">
                <div className="aspect-[16/10] overflow-hidden rounded-[6px] bg-[#EAE4DA]">
                  <img
                    src={SITE_IMAGES.diningLomi}
                    alt="Spoon lifting steaming thick Filipino Lomi noodles topped with crispy chicharon and egg"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fallbackApplied === '1') return;
                      img.dataset.fallbackApplied = '1';
                      img.src = SITE_IMAGES.fallbackDish;
                    }}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                  <div className="font-editorial text-[1.05rem] sm:text-[1.15rem] tracking-[0.01em] text-[#0E0E0E]">
                    — {BUSINESS.hours.toUpperCase()}
                  </div>
                  <span className="text-[11px] text-[#78726A]">(Lomi)</span>
                </div>
                <p className="mt-2 text-[12px] leading-[1.6] text-[#5C5750]">
                  {BUSINESS.sharjahAddress} · Also open at our {BUSINESS.otherBranch}.
                </p>
              </div>

              {/* Bottom-Right Circular Action Buttons + Faint Orbital Emblem */}
              <div className="flex flex-1 flex-col justify-between py-8 sm:py-10 lg:pl-10">
                <div className="flex items-center justify-end gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    aria-label={`Call ${BUSINESS.phoneDisplay}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4CEC3] text-[#1A1A1A] transition-colors duration-150 hover:border-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B80F12]"
                  >
                    <Phone className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                  <a
                    href={BUSINESS.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow ${BUSINESS.instagramHandle} on Instagram`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B80F12] text-white transition-colors duration-150 hover:bg-[#990B0E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B80F12]"
                  >
                    <Instagram className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </div>

                <div className="hidden lg:flex justify-end pt-10 pr-2">
                  <OrbitalEmblem
                    className="h-32 w-28 text-[#E4DDD2]"
                    strokeWidth={1}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: DELIVERY & VISIT SECTION + OVERLAPPING GIANT "VISIT US" TYPE */}
      <section
        id="visit"
        className="bg-[#F8F5F0] text-[#0E0E0E] pt-10 sm:pt-14 overflow-hidden"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          {/* Top 3-Part Row */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            {/* Left Headline */}
            <div className="md:col-span-5">
              <h2 className="font-editorial text-[#0E0E0E] text-[clamp(2.25rem,4.5vw,4.1rem)] leading-[0.92]">
                <span className="block">DELIVERY &amp;</span>
                <span className="block">
                  V
                  <span className="font-script-accent text-[#B80F12] text-[1.24em] -mx-[0.06em] translate-y-[0.04em]">
                    I
                  </span>
                  SIT DAILY.
                </span>
              </h2>
            </div>

            {/* Center Emblem + Delivery & Locations (Text Only for Delivery Platforms) */}
            <div className="md:col-span-5 flex items-start sm:items-center gap-5">
              <OrbitalEmblem
                className="h-14 w-12 text-[#1A1A1A] shrink-0"
                strokeWidth={1.1}
              />
              <div className="text-[12px] sm:text-[13px] leading-[1.6] text-[#5C5750] max-w-[290px]">
                <p className="font-semibold text-[#0E0E0E]">
                  Delivery via {BUSINESS.deliveryPlatforms.join(', ')}
                </p>
                <p className="mt-1">
                  {BUSINESS.hours} · {BUSINESS.sharjahAddress}, plus our{' '}
                  {BUSINESS.otherBranch}.
                </p>
              </div>
            </div>

            {/* Right Crimson Diagonal Arrow CTA */}
            <div className="md:col-span-2 flex md:justify-end">
              <a
                href={BUSINESS.phoneHref}
                aria-label={`Call ${BUSINESS.phoneDisplay} to order`}
                className="group flex h-12 w-12 items-center justify-center text-[#B80F12] transition-transform duration-150 hover:translate-x-1 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B80F12]"
              >
                <ArrowUpRight className="h-9 w-9" strokeWidth={1.3} />
              </a>
            </div>
          </div>
        </div>

        {/* Layered Editorial Transition: Centered Party Trays & Breads Photo Overlapping Giant Black VISIT US Type */}
        <div className="relative mt-12 sm:mt-16 lg:mt-20">
          {/* Foreground Centered Sunlit Filipino Breads & Party Trays Photo */}
          <div className="relative z-20 mx-auto w-[68%] max-w-[440px] sm:w-[44%] md:w-[34%] lg:w-[30%] -mb-[10vw] sm:-mb-[8.5vw] lg:-mb-[7.5vw]">
            <a
              href="#contact"
              aria-label="Jump to visit and contact details"
              className="group block w-full overflow-hidden rounded-[6px] bg-[#E8DFD1] shadow-[0_24px_48px_rgba(14,14,14,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B80F12]"
            >
              <div className="aspect-[1.06/1] overflow-hidden">
                <img
                  src={SITE_IMAGES.partyTrays}
                  alt="Freshly baked Filipino pandesal rolls, ensaymada, and savory party trays in warm sunlight"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fallbackApplied === '1') return;
                    img.dataset.fallbackApplied = '1';
                    img.src = SITE_IMAGES.fallbackDish;
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </a>
          </div>

          {/* Monumental Full-Bleed Edge-to-Edge VISIT US Typography */}
          <div className="relative z-10 w-full overflow-hidden pt-2 leading-none select-none">
            <div
              className="font-editorial text-[#0E0E0E] text-center whitespace-nowrap text-[17.5vw] leading-[0.76] tracking-[-0.04em] translate-y-[0.06em]"
              aria-label="Visit Us"
            >
              VISIT US
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: BLACK GIANT-TYPE CONTACT & ORDER BAND WITH PEEKING PANDESAL ROLLS */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#0E0E0E] text-white py-16 sm:py-24 lg:py-28"
      >
        {/* Left Peeking Filipino Pandesal Roll */}
        <img
          src={SITE_IMAGES.pandesalRoll}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none select-none absolute -left-14 sm:-left-16 lg:-left-20 bottom-4 sm:bottom-6 w-28 sm:w-40 lg:w-52 -rotate-12 opacity-95"
        />

        {/* Right Peeking Filipino Pandesal Roll */}
        <img
          src={SITE_IMAGES.pandesalRoll}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none select-none absolute -right-14 sm:-right-16 lg:-right-20 top-4 sm:top-6 w-28 sm:w-40 lg:w-52 rotate-[20deg] opacity-95"
        />

        <div className="relative z-10 mx-auto max-w-[780px] px-6 text-center">
          <h2 className="font-editorial text-white text-[clamp(1.95rem,4.5vw,3.9rem)] leading-[0.94]">
            <span className="block">{BUSINESS.hours.toUpperCase()}</span>
            <span className="block mt-1">
              SHARJ
              <span className="font-script-accent text-white text-[1.24em] -mx-[0.06em] translate-y-[0.05em]">
                A
              </span>
              H &amp; FUJAIRAH.
            </span>
          </h2>

          <p className="mt-5 text-[13px] sm:text-[14px] leading-[1.7] text-neutral-300">
            {BUSINESS.sharjahAddress} · Also open at our {BUSINESS.otherBranch}
          </p>
          <p className="mt-1 text-[12px] text-neutral-400">
            Delivery via {BUSINESS.deliveryPlatforms.join(' · ')}
          </p>

          {/* Direct Tappable Contact CTAs (No Fake Newsletter Form) */}
          <div className="mt-8 sm:mt-10 flex flex-col items-center gap-4">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-[46px] items-center gap-3.5 rounded-[4px] bg-white px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0E0E0E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B80F12] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Call {BUSINESS.phoneDisplay}</span>
              <ChevronsRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] sm:text-[13px] text-neutral-300">
              <a
                href={BUSINESS.emailHref}
                className="inline-flex min-h-[40px] items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-neutral-400" />
                <span>{BUSINESS.email}</span>
              </a>
              <span aria-hidden="true" className="text-neutral-600">
                ·
              </span>
              <a
                href={BUSINESS.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 hover:text-white transition-colors"
              >
                <Instagram className="h-3.5 w-3.5 text-neutral-400" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FULL-WIDTH FILIPINO BAKERY OVEN PHOTO + BREADS & COFFEE COPY */}
      <section className="relative w-full bg-[#0E0E0E]">
        <div className="relative w-full overflow-hidden">
          <img
            src={SITE_IMAGES.bakeryOven}
            alt="Baker wearing heat-resistant gloves pulling a tray of freshly baked golden Filipino pandesal rolls from a glowing deck oven"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallbackApplied === '1') return;
              img.dataset.fallbackApplied = '1';
              img.src = SITE_IMAGES.partyTrays;
            }}
            className="h-[280px] sm:h-[420px] lg:h-[580px] w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-[1440px] px-5 pb-6 sm:px-10 sm:pb-10 lg:px-14 lg:pb-12">
            <p className="font-editorial text-white text-[clamp(1.6rem,3.4vw,3rem)] leading-[0.95]">
              FILIPINO BREADS &amp; COFFEE
            </p>
            <p className="mt-1.5 text-[12px] sm:text-[13px] text-neutral-200 max-w-[520px]">
              Freshly baked Filipino breads &amp; coffee served daily 7AM–2AM at{' '}
              {BUSINESS.legalName}.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 9: BLACK FOOTER WITH GIANT FULL-WIDTH PINOY LOMIHAN WORDMARK */}
      <footer className="bg-[#0E0E0E] text-white pt-16 sm:pt-24 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          {/* Top Tagline & Large White Orbital Emblem */}
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <h2 className="font-editorial text-white text-[clamp(1.9rem,4.4vw,3.9rem)] leading-[0.94] max-w-[820px]">
              <span className="block">
                PANLASANG PIN
                <span className="font-script-accent text-white text-[1.24em] -mx-[0.06em] translate-y-[0.04em]">
                  O
                </span>
                Y AT
              </span>
              <span className="block">PANGMASANG PRESYO</span>
            </h2>

            <OrbitalEmblem
              className="h-20 w-18 sm:h-28 sm:w-24 text-white/90 shrink-0"
              strokeWidth={1.05}
            />
          </div>

          {/* Hairline-Separated Two-Row Footer Navigation & Factual Info */}
          <nav
            aria-label="Footer navigation"
            className="mt-14 sm:mt-20 border-t border-white/10"
          >
            {/* Row 1: Navigation & Social */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-white/10 text-[12px] sm:text-[13px] text-neutral-300">
              <a
                href="#menu"
                className="text-left hover:text-white transition-colors whitespace-nowrap"
              >
                Menu
              </a>
              <a
                href="#about"
                className="text-left sm:text-center hover:text-white transition-colors whitespace-nowrap"
              >
                About
              </a>
              <a
                href="#visit"
                className="text-left sm:text-center hover:text-white transition-colors whitespace-nowrap"
              >
                Visit &amp; Delivery
              </a>
              <a
                href={BUSINESS.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-left sm:text-right hover:text-white transition-colors whitespace-nowrap"
              >
                Instagram ({BUSINESS.instagramHandle})
              </a>
            </div>

            {/* Row 2: Locations & Delivery Platforms (Text Only) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-b border-white/10 text-[12px] sm:text-[13px] text-neutral-300">
              <p className="text-left">{BUSINESS.sharjahAddress}</p>
              <p className="text-left sm:text-center">
                Also open: {BUSINESS.otherBranch}
              </p>
              <p className="text-left sm:text-right">
                Delivery: {BUSINESS.deliveryPlatforms.join(' · ')}
              </p>
            </div>
          </nav>

          {/* Bottom Hours | Call CTA | Email & Phone */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:items-center text-[12px] sm:text-[13px] text-neutral-300">
            <div className="leading-[1.7] tabular-nums">
              <p>{BUSINESS.hours}</p>
              <p className="text-neutral-400">{BUSINESS.legalName}</p>
            </div>

            <div className="flex sm:justify-center">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-4 rounded-[4px] bg-white px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0E0E0E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B80F12] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Call to Order</span>
                <ChevronsRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>

            <div className="sm:text-right leading-[1.7] tabular-nums">
              <p>
                <a
                  href={BUSINESS.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS.email}
                </a>
              </p>
              <p className="text-neutral-400">
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Exact Demo Credit Line */}
          <div className="mt-10 border-t border-white/10 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-neutral-500">
            <p>{BUSINESS.credit}</p>
            <p>{BUSINESS.googleReviewCount} Google reviews · Sharjah &amp; Fujairah</p>
          </div>
        </div>

        {/* Giant Full-Bleed White PINOY LOMIHAN Footer Wordmark */}
        <div className="mt-10 sm:mt-16 w-full overflow-hidden px-1 sm:px-2 pb-1">
          <div className="w-full text-center text-white text-[11.2vw] leading-[0.82] tracking-[-0.03em] translate-y-[0.06em]">
            <PinoyWordmark scriptClassName="text-[1.42em] translate-y-[0.04em]" />
          </div>
        </div>
      </footer>
    </>
  );
};
