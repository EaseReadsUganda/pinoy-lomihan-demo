import React from 'react';
import { ArrowUpRight, ChevronsRight, Instagram, Phone } from 'lucide-react';
import { BUSINESS, MENU_DISHES, MenuDish, SITE_IMAGES } from '../data/pinoyLomihanData';
import { OrbitalEmblem } from './BrandOrnaments';

interface DishTileProps {
  dish: MenuDish;
  aspectClass: string;
  arrowSizeClass?: string;
}

const DishTile: React.FC<DishTileProps> = ({
  dish,
  aspectClass,
  arrowSizeClass = 'h-9 w-9',
}) => (
  <article className="group flex flex-col">
    <a
      href={BUSINESS.phoneHref}
      aria-label={`Call ${BUSINESS.phoneDisplay} to order ${dish.name}`}
      className={`relative block overflow-hidden bg-[#232323] ${aspectClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B80F12]`}
    >
      <img
        src={dish.image}
        alt={dish.alt}
        referrerPolicy="no-referrer"
        onError={(e) => {
          const img = e.currentTarget;
          if (img.dataset.fallbackApplied === '1') {
            if (img.dataset.fallbackApplied2 === '1') return;
            img.dataset.fallbackApplied2 = '1';
            img.src = SITE_IMAGES.fallbackDish;
            return;
          }
          img.dataset.fallbackApplied = '1';
          img.src = dish.fallbackImage;
        }}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.045]"
      />
      {/* Signature Top-Right Crimson Arrow CTA */}
      <span
        aria-hidden="true"
        className={`absolute right-0 top-0 z-10 flex ${arrowSizeClass} items-center justify-center bg-[#B80F12] text-white transition-colors duration-150 group-hover:bg-[#990B0E]`}
      >
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2}
        />
      </span>
    </a>

    {/* Clean Editorial Footer Row: Dish Name Left, Call / Instagram Links Right (NO prices) */}
    <div className="mt-3 flex items-baseline justify-between gap-3">
      <h3 className="text-[13px] sm:text-[14px] font-medium text-neutral-100 truncate">
        {dish.name}
      </h3>
      <div className="flex items-center gap-3 shrink-0 text-[11px] uppercase tracking-[0.08em]">
        <a
          href={BUSINESS.phoneHref}
          className="text-neutral-300 hover:text-white transition-colors whitespace-nowrap"
        >
          Call
        </a>
        <span aria-hidden="true" className="text-neutral-600">
          ·
        </span>
        <a
          href={BUSINESS.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-400 hover:text-white transition-colors whitespace-nowrap"
        >
          Instagram
        </a>
      </div>
    </div>
  </article>
);

export const ProductsAndDetailSections: React.FC = () => {
  const [chickenInasal, palabok, lugaw, haloHalo, lomi, breadsCoffee] = MENU_DISHES;

  return (
    <>
      {/* SECTION 3: BLACK MENU GRID WITH RED ARROWS (NO PRICES) */}
      <section
        id="menu"
        className="bg-[#0E0E0E] text-white py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          {/* Header Row: Huge Headline | Factual Copy | White CTA */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="font-editorial text-white text-[clamp(2.25rem,4.7vw,4.25rem)] leading-[0.92]">
                <span className="block">DISHES WE</span>
                <span className="block">
                  SERV
                  <span className="font-script-accent text-[#B80F12] text-[1.24em] -mx-[0.06em] translate-y-[0.05em]">
                    E
                  </span>{' '}
                  DAILY
                </span>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:col-start-6">
              <p className="text-[12px] sm:text-[13px] leading-[1.65] text-neutral-400 max-w-[310px]">
                {BUSINESS.tagline} — Filipino classics and freshly baked Filipino
                breads &amp; coffee served daily 7AM–2AM.
              </p>
            </div>

            <div className="lg:col-span-3 flex lg:justify-end">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-4 rounded-[4px] bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0E0E0E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B80F12] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Call to Order</span>
                <ChevronsRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>

          {/* Asymmetric Editorial Menu Grid — Row 1 */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6 lg:items-start">
            {/* Large Feature Dish: Chicken Inasal */}
            <div className="sm:col-span-2 lg:col-span-5">
              <DishTile
                dish={chickenInasal}
                aspectClass="aspect-square"
                arrowSizeClass="h-12 w-12 sm:h-14 sm:w-14"
              />
            </div>

            {/* Medium Dish: Palabok */}
            <div className="lg:col-start-7 lg:col-span-3">
              <DishTile
                dish={palabok}
                aspectClass="aspect-[4/4.3]"
                arrowSizeClass="h-9 w-9"
              />
            </div>

            {/* Compact Dish: Lugaw */}
            <div className="lg:col-start-10 lg:col-span-3">
              <DishTile
                dish={lugaw}
                aspectClass="aspect-[1/0.82]"
                arrowSizeClass="h-9 w-9"
              />
            </div>
          </div>

          {/* Asymmetric Editorial Menu Grid — Row 2 (Offset Right on Desktop) */}
          <div className="mt-10 sm:mt-14 lg:mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3 lg:grid-cols-12 lg:gap-6 lg:items-start">
            {/* Offset Dish: Halo-Halo */}
            <div className="lg:col-start-4 lg:col-span-3">
              <DishTile
                dish={haloHalo}
                aspectClass="aspect-[4/4.3]"
                arrowSizeClass="h-9 w-9"
              />
            </div>

            {/* Shorter Dish: Lomi */}
            <div className="lg:col-start-7 lg:col-span-3">
              <DishTile
                dish={lomi}
                aspectClass="aspect-[1/0.86]"
                arrowSizeClass="h-9 w-9"
              />
            </div>

            {/* Taller Dish: Filipino Breads & Coffee */}
            <div className="lg:col-start-10 lg:col-span-3">
              <DishTile
                dish={breadsCoffee}
                aspectClass="aspect-[4/4.5]"
                arrowSizeClass="h-9 w-9"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: RED DETAIL BLOCK + FILIPINO BOODLE FEAST PHOTO (50/50 FULL-BLEED SPLIT) */}
      <section id="boodle" className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Left Crimson Editorial Block */}
        <div className="bg-[#B80F12] text-white flex flex-col justify-between px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24 min-h-[420px] lg:min-h-[680px]">
          <div>
            <h2 className="font-editorial text-white text-[clamp(2.3rem,4.4vw,4rem)] leading-[0.92]">
              <span className="block">
                BOODLE F
                <span className="font-script-accent text-white text-[1.24em] -mx-[0.06em] translate-y-[0.04em]">
                  E
                </span>
                AST
              </span>
              <span className="block">&amp; PARTY TRAYS.</span>
            </h2>
          </div>

          <div className="my-12 lg:my-0">
            <OrbitalEmblem className="h-24 w-20 sm:h-28 sm:w-24 text-white/95" strokeWidth={1.1} />
          </div>

          <div>
            <p className="max-w-[450px] text-[13px] sm:text-[14px] leading-[1.65] text-white/95">
              Gather with family and friends for our Boodle Feast + 2 hours videoke,
              or book party trays and catering from {BUSINESS.legalName}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.08em]">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-white px-5 py-2.5 text-[#0E0E0E] whitespace-nowrap transition-colors hover:bg-[#0E0E0E] hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-white/40 px-4 py-2.5 text-white whitespace-nowrap transition-colors hover:bg-white hover:text-[#0E0E0E]"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Full-Bleed Boodle Feast Spread Photo */}
        <div className="relative bg-[#ECE9E2] min-h-[380px] sm:min-h-[500px] lg:min-h-[680px]">
          <img
            src={SITE_IMAGES.boodleFeast}
            alt="Traditional Filipino Boodle Feast served on banana leaves with rice, grilled chicken inasal, lumpia, pancit, grilled seafood, and calamansi"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallbackApplied === '1') return;
              img.dataset.fallbackApplied = '1';
              img.src = SITE_IMAGES.diningSpread;
            }}
            className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
          />
        </div>
      </section>
    </>
  );
};
