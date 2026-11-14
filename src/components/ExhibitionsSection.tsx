import React, { useState } from 'react';
import { Calendar, Check, ChevronRight, X } from 'lucide-react';
import {
  EXHIBITIONS,
  Exhibition,
  Language,
  UPCOMING_EVENTS,
  MuseumEvent,
} from '../data/museumData';
import { MuseumImage } from './MuseumImage';

interface ExhibitionsSectionProps {
  lang: Language;
  onOpenTickets: () => void;
}

export const ExhibitionsSection: React.FC<ExhibitionsSectionProps> = ({
  lang,
  onOpenTickets,
}) => {
  const [filter, setFilter] = useState<'all' | 'current' | 'permanent' | 'upcoming'>('all');
  const [selectedExhibition, setSelectedExhibition] = useState<Exhibition | null>(null);
  const [rsvpedEvents, setRsvpedEvents] = useState<Record<string, boolean>>({});
  const [rsvpTarget, setRsvpTarget] = useState<MuseumEvent | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');

  const filtered =
    filter === 'all' ? EXHIBITIONS : EXHIBITIONS.filter((ex) => ex.status === filter);

  const leadExhibition = filtered[0] || EXHIBITIONS[0];
  const secondaryExhibitions = filtered.slice(1);

  const statusText = (status: Exhibition['status']) => {
    if (status === 'current') return lang === 'tr' ? 'Güncel Sergi' : 'Current Exhibition';
    if (status === 'permanent') return lang === 'tr' ? 'Kalıcı Koleksiyon' : 'Permanent Collection';
    return lang === 'tr' ? 'Yaklaşan Sergi' : 'Upcoming Exhibition';
  };

  const handleConfirmRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpTarget || !rsvpName.trim() || !rsvpEmail.trim()) return;
    setRsvpedEvents((prev) => ({ ...prev, [rsvpTarget.id]: true }));
    setRsvpTarget(null);
    setRsvpName('');
    setRsvpEmail('');
  };

  return (
    <section id="sergiler" className="py-16 lg:py-24 border-b border-[#E2DDD3] bg-[#F2EFE9]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8B3A1E] mb-2">
              {lang === 'tr' ? '02. Sergiler ve Etkinlik Takvimi' : '02. Exhibitions & Calendar'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance">
              {lang === 'tr'
                ? 'Kalıcı Koleksiyon, Güncel ve Yaklaşan Sergiler'
                : 'Permanent, Current & Upcoming Exhibitions'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'tr' ? 'Sergi filtresi' : 'Exhibition filter'}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-[#D6CEBE]"
          >
            {(
              [
                { id: 'all', label: lang === 'tr' ? 'Tümü' : 'All' },
                { id: 'current', label: lang === 'tr' ? 'Güncel' : 'Current' },
                { id: 'permanent', label: lang === 'tr' ? 'Kalıcı' : 'Permanent' },
                { id: 'upcoming', label: lang === 'tr' ? 'Yaklaşan' : 'Upcoming' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tier 1: Lead Exhibition */}
        {leadExhibition && (
          <article className="bg-white border border-[#E2DDD3] grid grid-cols-1 lg:grid-cols-12 items-stretch mb-8">
            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] bg-[#EBE6DF] overflow-hidden">
              <MuseumImage
                src={leadExhibition.image}
                alt={leadExhibition.title[lang]}
                className="w-full h-full lg:absolute lg:inset-0 object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-3">
                  <span className="font-semibold text-[#8B3A1E]">
                    {statusText(leadExhibition.status)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{leadExhibition.wing[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{leadExhibition.dates[lang]}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-tight mb-3">
                  {leadExhibition.title[lang]}
                </h3>

                <p className="text-sm font-medium text-[#44403C] mb-4">
                  {leadExhibition.subtitle[lang]}
                </p>

                <p className="text-sm text-[#57534E] leading-relaxed mb-6">
                  {leadExhibition.summary[lang]}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E2DDD3] flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-serif italic text-[#57534E]">
                  {leadExhibition.curator[lang]}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedExhibition(leadExhibition)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] hover:text-[#8B3A1E] transition-colors cursor-pointer py-2 whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'tr' ? 'Sergi Dosyasını Oku' : 'Read Curatorial Essay'}</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Tier 2: Secondary Exhibitions */}
        {secondaryExhibitions.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {secondaryExhibitions.map((ex) => (
              <article
                key={ex.id}
                className="bg-white border border-[#E2DDD3] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#EBE6DF] overflow-hidden border-b border-[#E2DDD3]">
                    <MuseumImage
                      src={ex.image}
                      alt={ex.title[lang]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#57534E] mb-2">
                      <span className="font-medium text-[#8B3A1E]">{statusText(ex.status)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{ex.dates[lang]}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] mb-2 leading-snug">
                      {ex.title[lang]}
                    </h3>
                    <p className="text-xs text-[#57534E] leading-relaxed">{ex.summary[lang]}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-[#EFECE6] flex items-center justify-between text-xs">
                  <span className="text-[#78716C]">{ex.wing[lang]}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedExhibition(ex)}
                    className="font-semibold text-[#1C1917] hover:text-[#8B3A1E] cursor-pointer py-1 whitespace-nowrap shrink-0"
                  >
                    {lang === 'tr' ? 'Detaylar →' : 'Details →'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Tier 3: Upcoming Events Calendar */}
        <div className="bg-white border border-[#E2DDD3] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2DDD3]">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-[#8B3A1E]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                {lang === 'tr' ? 'Yaklaşan Etkinlik Takvimi' : 'Upcoming Events Calendar'}
              </h3>
            </div>
            <span className="text-xs text-[#57534E]">
              {lang === 'tr'
                ? 'Müze bileti sahipleri için ücretsiz ön kayıt'
                : 'Complimentary reservation for museum ticket holders'}
            </span>
          </div>

          <div className="divide-y divide-[#E2DDD3]">
            {UPCOMING_EVENTS.map((evt) => {
              const isBooked = Boolean(rsvpedEvents[evt.id]);
              return (
                <div
                  key={evt.id}
                  className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                      <span className="font-mono font-medium text-[#1C1917] tabular-nums">
                        {evt.date[lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{evt.time}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8B3A1E] font-medium">{evt.category[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{evt.location[lang]}</span>
                    </div>
                    <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                      {evt.title[lang]}
                    </h4>
                    <p className="text-xs text-[#57534E]">{evt.speaker[lang]}</p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-xs font-mono text-[#78716C] tabular-nums">
                      {lang === 'tr'
                        ? `${isBooked ? evt.seatsLeft - 1 : evt.seatsLeft} kontenjan`
                        : `${isBooked ? evt.seatsLeft - 1 : evt.seatsLeft} seats left`}
                    </span>

                    {isBooked ? (
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#14532D] bg-[#F2EFE9] border border-[#D6CEBE]">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'tr' ? 'Kayıt Alındı' : 'Registered'}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRsvpTarget(evt)}
                        className="px-4 py-2 min-h-[40px] text-xs font-medium text-[#1C1917] border border-[#C9C1B2] bg-[#FBF9F5] hover:bg-[#1C1917] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {lang === 'tr' ? 'Yer Ayırt' : 'Reserve Seat'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Curatorial Exhibition Detail Modal */}
      {selectedExhibition && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedExhibition.title[lang]}
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
        >
          <div className="bg-[#FBF9F5] border border-[#D6CEBE] max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-[#FBF9F5] border-b border-[#E2DDD3] px-6 py-4 flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[#8B3A1E]">
                {statusText(selectedExhibition.status)} · {selectedExhibition.wing[lang]}
              </span>
              <button
                type="button"
                onClick={() => setSelectedExhibition(null)}
                aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
                className="w-10 h-10 inline-flex items-center justify-center border border-[#D6CEBE] hover:bg-[#F2EFE9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="aspect-[16/9] bg-[#EBE6DF] border border-[#E2DDD3] overflow-hidden">
                <MuseumImage
                  src={selectedExhibition.image}
                  alt={selectedExhibition.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <p className="text-xs font-mono text-[#78716C] tabular-nums mb-2">
                  {selectedExhibition.dates[lang]} · {selectedExhibition.curator[lang]}
                </p>
                <h3 className="font-serif text-3xl font-semibold text-[#1C1917] mb-2">
                  {selectedExhibition.title[lang]}
                </h3>
                <p className="text-sm font-medium text-[#44403C]">
                  {selectedExhibition.subtitle[lang]}
                </p>
              </div>

              <div className="border-t border-b border-[#E2DDD3] py-6">
                <p className="editorial-drop-cap text-base leading-loose text-[#292524] max-w-prose">
                  {selectedExhibition.essay[lang]}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#57534E] mb-3">
                  {lang === 'tr' ? 'Sergi Öne Çıkanları' : 'Exhibition Highlights'}
                </h4>
                <ul className="space-y-2 text-sm text-[#1C1917]">
                  {selectedExhibition.highlights.map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#8B3A1E] font-mono">0{idx + 1}.</span>
                      <span>{hl[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedExhibition(null)}
                  className="px-4 py-2.5 text-xs font-medium border border-[#D6CEBE] text-[#1C1917] hover:bg-[#F2EFE9] cursor-pointer"
                >
                  {lang === 'tr' ? 'Kapat' : 'Close'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedExhibition(null);
                    onOpenTickets();
                  }}
                  className="px-5 py-2.5 text-xs font-medium bg-[#8B3A1E] text-white hover:bg-[#702D16] cursor-pointer"
                >
                  {lang === 'tr' ? 'Bu Sergi İçin Bilet Al' : 'Book Admission Ticket'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Event RSVP Modal */}
      {rsvpTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={rsvpTarget.title[lang]}
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleConfirmRsvp}
            className="bg-[#FBF9F5] border border-[#D6CEBE] max-w-md w-full p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2DDD3] pb-3">
              <div>
                <p className="font-mono text-xs text-[#8B3A1E]">{rsvpTarget.date[lang]}</p>
                <h3 className="font-serif text-xl font-semibold text-[#1C1917] mt-1">
                  {rsvpTarget.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRsvpTarget(null)}
                aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
                className="p-2 border border-[#D6CEBE] hover:bg-[#F2EFE9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#1C1917] mb-1">
                  {lang === 'tr' ? 'Ad Soyad' : 'Full Name'}
                </label>
                <input
                  type="text"
                  required
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder={lang === 'tr' ? 'Örn. Zeynep Kaya' : 'e.g. Zeynep Kaya'}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1C1917] mb-1">
                  {lang === 'tr' ? 'E-posta Adresi' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  value={rsvpEmail}
                  onChange={(e) => setRsvpEmail(e.target.value)}
                  placeholder="ornek@eposta.com"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setRsvpTarget(null)}
                className="px-4 py-2.5 text-xs font-medium border border-[#D6CEBE] hover:bg-[#F2EFE9] cursor-pointer"
              >
                {lang === 'tr' ? 'Vazgeç' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-medium bg-[#1C1917] text-white hover:bg-[#8B3A1E] cursor-pointer"
              >
                {lang === 'tr' ? 'Kaydı Tamamla' : 'Confirm Seat'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
