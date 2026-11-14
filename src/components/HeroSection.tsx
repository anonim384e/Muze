import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { Language, MUSEUM_IMAGES, UI_COPY } from '../data/museumData';
import { MuseumImage } from './MuseumImage';

interface HeroSectionProps {
  lang: Language;
  onOpenTickets: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenTickets }) => {
  const t = UI_COPY[lang];

  return (
    <section id="top" className="border-b border-[#E2DDD3] bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Two-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="font-mono text-xs tracking-widest uppercase text-[#8B3A1E] mb-4">
                {t.heroKicker}
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#1C1917] text-balance mb-6">
                {t.heroTitle}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#44403C] max-w-xl mb-8">
                {t.heroLead}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenTickets}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[44px] text-sm font-medium text-white bg-[#1C1917] hover:bg-[#8B3A1E] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1C1917]"
                >
                  <span>{t.heroPrimaryBtn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#sanal-tur"
                  className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[44px] text-sm font-medium text-[#1C1917] border border-[#C9C1B2] bg-[#FBF9F5] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3A1E]"
                >
                  <Compass className="w-4 h-4 text-[#8B3A1E]" aria-hidden="true" />
                  <span>{t.heroSecondaryBtn}</span>
                </a>
              </div>

              <div className="pt-5 border-t border-[#E2DDD3] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#57534E]">
                <span className="font-medium text-[#1C1917]">
                  {lang === 'tr' ? 'Öne Çıkan Sergi:' : 'Featured Exhibition:'}
                </span>
                <span>
                  {lang === 'tr'
                    ? 'Işığın Taşı: Anadolu’da Mermer ve Hikâye'
                    : 'Stone of Light: Marble & Narrative in Anatolia'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {lang === 'tr' ? '28 Mart 2027’ye kadar' : 'Through 28 Mar 2027'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] border border-[#D6CEBE] overflow-hidden bg-[#EBE6DF]">
                <MuseumImage
                  src={MUSEUM_IMAGES.heroFacade}
                  alt={
                    lang === 'tr'
                      ? 'Boğaziçi Müzesi Karaköy rıhtım cephesi ve konsol cam galerisi'
                      : 'Bosphorus Museum Karaköy waterfront limestone colonnade and cantilevered gallery'
                  }
                  loading="eager"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E] flex items-center justify-between gap-4">
                <span>
                  {lang === 'tr'
                    ? 'Şek. 1 — Boğaziçi Müzesi Ana Bina ve Rıhtım Yürüyüş Yolu, Karaköy'
                    : 'Fig. 1 — Main Pavilion & Waterfront Promenade, Karaköy Quay'}
                </span>
                <span className="font-mono not-italic text-[11px] text-[#78716C] tabular-nums">
                  41.0235° N, 28.9765° E
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Quick Visit Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#E2DDD3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <a
            href="#ziyaret"
            className="group block p-4 bg-[#F2EFE9]/70 border border-[#E2DDD3] hover:border-[#8B3A1E] transition-colors"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1">
              {t.heroQuickHoursTitle}
            </p>
            <p className="text-sm font-semibold text-[#1C1917] group-hover:text-[#8B3A1E] transition-colors tabular-nums">
              {t.heroQuickHoursVal}
            </p>
            <p className="text-xs text-[#57534E] mt-1">{t.heroQuickHoursSub}</p>
          </a>

          <button
            type="button"
            onClick={onOpenTickets}
            className="group text-left block p-4 bg-[#F2EFE9]/70 border border-[#E2DDD3] hover:border-[#8B3A1E] transition-colors cursor-pointer"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1">
              {t.heroQuickTicketTitle}
            </p>
            <p className="text-sm font-semibold text-[#1C1917] group-hover:text-[#8B3A1E] transition-colors tabular-nums">
              {t.heroQuickTicketVal}
            </p>
            <p className="text-xs text-[#57534E] mt-1">{t.heroQuickTicketSub}</p>
          </button>

          <a
            href="#ulasim"
            className="group block p-4 bg-[#F2EFE9]/70 border border-[#E2DDD3] hover:border-[#8B3A1E] transition-colors"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1">
              {t.heroQuickTransitTitle}
            </p>
            <p className="text-sm font-semibold text-[#1C1917] group-hover:text-[#8B3A1E] transition-colors">
              {t.heroQuickTransitVal}
            </p>
            <p className="text-xs text-[#57534E] mt-1">{t.heroQuickTransitSub}</p>
          </a>

          <a
            href="#erisilebilirlik"
            className="group block p-4 bg-[#F2EFE9]/70 border border-[#E2DDD3] hover:border-[#8B3A1E] transition-colors"
          >
            <p className="text-xs font-mono uppercase tracking-wider text-[#78716C] mb-1">
              {t.heroQuickAccessTitle}
            </p>
            <p className="text-sm font-semibold text-[#1C1917] group-hover:text-[#8B3A1E] transition-colors">
              {t.heroQuickAccessVal}
            </p>
            <p className="text-xs text-[#57534E] mt-1">{t.heroQuickAccessSub}</p>
          </a>
        </div>
      </div>
    </section>
  );
};
