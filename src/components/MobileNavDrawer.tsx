import React from 'react';
import { ArrowUpRight, Instagram, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/pinoyLomihanData';
import { PinoyWordmark } from './BrandOrnaments';

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  open,
  onClose,
}) => {
  if (!open) return null;

  const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Boodle Feast', href: '#boodle' },
    { label: '134 Google Reviews', href: '#reviews' },
    { label: 'Visit & Delivery', href: '#visit' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-full max-w-[360px] flex-col justify-between overflow-y-auto bg-[#0E0E0E] p-7 text-white shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <span className="text-[#B80F12] text-xl">
              <PinoyWordmark scriptClassName="text-[1.35em] translate-y-[0.04em]" />
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-6 flex flex-col">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="group flex min-h-[48px] items-center justify-between py-3 border-b border-white/10 font-editorial text-2xl text-white hover:text-[#E03538] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-neutral-500 group-hover:text-[#E03538]" />
              </a>
            ))}
          </nav>

          <div className="mt-7 flex flex-col gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#B80F12] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.09em] text-white hover:bg-[#990B0E] transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-[4px] border border-white/25 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.09em] text-white hover:bg-white hover:text-[#0E0E0E] transition-colors whitespace-nowrap"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{BUSINESS.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-[12px] text-neutral-400 leading-relaxed">
          <p className="text-white font-medium">{BUSINESS.legalName}</p>
          <p>{BUSINESS.sharjahAddress}</p>
          <p>Also in {BUSINESS.otherBranch} · {BUSINESS.hours}</p>
          <p className="mt-1">
            <a href={BUSINESS.emailHref} className="hover:text-white underline underline-offset-4">
              {BUSINESS.email}
            </a>
          </p>
        </div>
      </aside>
    </div>
  );
};
