import React, { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Language, UI_COPY } from '../data/museumData';

interface TopBarProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  onOpenTickets: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  onToggleLang,
  onOpenTickets,
  cartCount,
  onOpenCart,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang];

  const navItems = [
    { href: '#ziyaret', label: t.navVisit },
    { href: '#sergiler', label: t.navExhibitions },
    { href: '#koleksiyon', label: t.navCollection },
    { href: '#egitim', label: t.navEducation },
    { href: '#kurumsal', label: t.navCorporate },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3A1E]"
          >
            {t.brandName}
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label={lang === 'tr' ? 'Ana Gezinme' : 'Primary Navigation'}
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#44403C]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3A1E]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenTickets}
              className="px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-medium text-white bg-[#8B3A1E] hover:bg-[#702D16] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8B3A1E]"
            >
              {t.ctaBuyTicket}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={lang === 'tr' ? 'Menüyü aç' : 'Toggle menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C1917] border border-[#D6CEBE] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2DDD3] bg-[#FBF9F5] px-4 py-4 space-y-3">
            <nav className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-2 text-base font-medium text-[#1C1917] hover:bg-[#F2EFE9] border-b border-[#EFECE6]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center border border-[#D6CEBE] bg-[#F2EFE9] p-0.5">
                <button
                  type="button"
                  onClick={() => onToggleLang('tr')}
                  className={`px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                    lang === 'tr' ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                  }`}
                >
                  Türkçe
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                    lang === 'en' ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                  }`}
                >
                  English
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCart();
                }}
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#1C1917] border border-[#D6CEBE] bg-white cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {t.bagLabel} ({cartCount})
                </span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Operational Utility Ribbon (Pattern A — non-sticky so mobile sticky height stays minimal) */}
      <div className="bg-[#F2EFE9] border-b border-[#E2DDD3] text-xs text-[#44403C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-[#1C1917]">{t.utilityOpenToday}</span>
            <span aria-hidden="true" className="text-[#A8A29E]">·</span>
            <span>{t.utilityThursday}</span>
            <span aria-hidden="true" className="text-[#A8A29E] hidden sm:inline">·</span>
            <span className="hidden sm:inline">{t.utilityAdmission}</span>
            <span aria-hidden="true" className="text-[#A8A29E] hidden md:inline">·</span>
            <span className="hidden md:inline">{t.utilityLocation}</span>
            <span aria-hidden="true" className="text-[#A8A29E] hidden lg:inline">·</span>
            <a
              href="#erisilebilirlik"
              className="hidden lg:inline underline decoration-[#D6CEBE] hover:decoration-[#1C1917] text-[#1C1917]"
            >
              {t.utilityAccessible}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1917] hover:text-[#8B3A1E] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1 px-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                {t.bagLabel} ({cartCount})
              </span>
            </button>

            <span aria-hidden="true" className="text-[#D6CEBE]">|</span>

            <div
              role="group"
              aria-label={lang === 'tr' ? 'Dil Seçimi' : 'Language Selection'}
              className="inline-flex items-center border border-[#D6CEBE] bg-[#FBF9F5]"
            >
              <button
                type="button"
                onClick={() => onToggleLang('tr')}
                className={`px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'tr'
                    ? 'bg-[#1C1917] text-white'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-[#1C1917] text-white'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
