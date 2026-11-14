import React, { useMemo, useState } from 'react';
import { Headphones, Search, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  COLLECTION_ARTIFACTS,
  CollectionArtifact,
  Language,
} from '../data/museumData';
import { MuseumImage } from './MuseumImage';

interface CollectionSectionProps {
  lang: Language;
  onSelectAudioTrack: (trackId: string) => void;
  externalArtifactId?: string | null;
  onClearExternalArtifact?: () => void;
}

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  lang,
  onSelectAudioTrack,
  externalArtifactId,
  onClearExternalArtifact,
}) => {
  const [query, setQuery] = useState('');
  const [periodFilter, setPeriodFilter] = useState<'all' | 'antiquity' | 'ottoman' | 'contemporary'>('all');
  const [mediumFilter, setMediumFilter] = useState<'all' | 'ceramic' | 'sculpture' | 'manuscript'>('all');
  const [activeArtifact, setActiveArtifact] = useState<CollectionArtifact | null>(null);
  const [zoomed, setZoomed] = useState(false);

  React.useEffect(() => {
    if (externalArtifactId) {
      const found = COLLECTION_ARTIFACTS.find((a) => a.id === externalArtifactId);
      if (found) {
        setActiveArtifact(found);
        setZoomed(false);
      }
      onClearExternalArtifact?.();
    }
  }, [externalArtifactId, onClearExternalArtifact]);

  const filteredArtifacts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COLLECTION_ARTIFACTS.filter((item) => {
      if (periodFilter !== 'all' && item.period !== periodFilter) return false;
      if (mediumFilter !== 'all' && item.mediumKey !== mediumFilter) return false;
      if (!q) return true;
      return (
        item.title[lang].toLowerCase().includes(q) ||
        item.accessionNumber.toLowerCase().includes(q) ||
        item.artistOrWorkshop[lang].toLowerCase().includes(q) ||
        item.story[lang].toLowerCase().includes(q)
      );
    });
  }, [query, periodFilter, mediumFilter, lang]);

  return (
    <section id="koleksiyon" className="py-16 lg:py-24 border-b border-[#E2DDD3] bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8B3A1E] mb-2">
              {lang === 'tr' ? '03. Dijital Koleksiyon ve Arşiv' : '03. Digital Collection & Archive'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance">
              {lang === 'tr'
                ? 'Aranabilir Envanter Kataloğu ve Eser Hikâyeleri'
                : 'Searchable Accession Catalog & Provenance Archive'}
            </h2>
          </div>
          <p className="text-xs font-mono text-[#57534E] tabular-nums">
            {lang === 'tr'
              ? `${filteredArtifacts.length} / ${COLLECTION_ARTIFACTS.length} katalog kaydı gösteriliyor`
              : `Showing ${filteredArtifacts.length} of ${COLLECTION_ARTIFACTS.length} cataloged works`}
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-[#F2EFE9]/60 border border-[#E2DDD3] p-4 sm:p-5 mb-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5 relative">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={lang === 'tr' ? 'Koleksiyonda ara' : 'Search collection'}
                placeholder={
                  lang === 'tr'
                    ? 'Eser adı, dönem veya envanter no (ör. ENV. 2021)...'
                    : 'Search title, workshop, or accession no. (e.g. ENV. 2021)...'
                }
                className="w-full pl-10 pr-4 py-2.5 min-h-[42px] text-sm bg-white border border-[#C9C1B2] text-[#1C1917] focus:outline-none focus:border-[#8B3A1E]"
              />
            </div>

            <div className="md:col-span-7 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 p-1 bg-[#EBE6DF] border border-[#D6CEBE]">
                {(
                  [
                    { id: 'all', label: lang === 'tr' ? 'Tüm Dönemler' : 'All Periods' },
                    { id: 'antiquity', label: lang === 'tr' ? 'Antik Çağ' : 'Antiquity' },
                    { id: 'ottoman', label: lang === 'tr' ? 'Osmanlı' : 'Ottoman' },
                    { id: 'contemporary', label: lang === 'tr' ? 'Çağdaş' : 'Contemporary' },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPeriodFilter(p.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      periodFilter === p.id
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <select
                value={mediumFilter}
                onChange={(e) => setMediumFilter(e.target.value as typeof mediumFilter)}
                aria-label={lang === 'tr' ? 'Malzeme türü' : 'Medium filter'}
                className="px-3 py-2 min-h-[40px] text-xs font-medium bg-white border border-[#C9C1B2] text-[#1C1917] focus:outline-none focus:border-[#8B3A1E]"
              >
                <option value="all">
                  {lang === 'tr' ? 'Tüm Teknikler' : 'All Mediums'}
                </option>
                <option value="ceramic">
                  {lang === 'tr' ? 'Seramik & Çini' : 'Ceramics & Fritware'}
                </option>
                <option value="sculpture">
                  {lang === 'tr' ? 'Heykel & Mimari' : 'Sculpture & Stone'}
                </option>
                <option value="manuscript">
                  {lang === 'tr' ? 'Yazma & Bilim Aleti' : 'Manuscripts & Instruments'}
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Catalog Grid */}
        {filteredArtifacts.length === 0 ? (
          <div className="border border-[#E2DDD3] bg-[#F2EFE9]/40 p-12 text-center">
            <p className="font-serif text-xl text-[#1C1917] mb-2">
              {lang === 'tr'
                ? 'Arama kriterlerinize uygun eser bulunamadı.'
                : 'No artifacts match your current filter criteria.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setPeriodFilter('all');
                setMediumFilter('all');
              }}
              className="mt-2 px-4 py-2 text-xs font-medium border border-[#C9C1B2] bg-white hover:bg-[#F2EFE9] cursor-pointer"
            >
              {lang === 'tr' ? 'Filtreleri Sıfırla' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredArtifacts.map((artifact) => (
              <article
                key={artifact.id}
                className="bg-white border border-[#E2DDD3] flex flex-col justify-between group"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArtifact(artifact);
                      setZoomed(false);
                    }}
                    className="block w-full aspect-[4/3] bg-[#1C1917] overflow-hidden border-b border-[#E2DDD3] cursor-pointer text-left"
                  >
                    <MuseumImage
                      src={artifact.image}
                      alt={artifact.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </button>

                  <div className="p-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] tabular-nums mb-1.5">
                      {artifact.accessionNumber} · {artifact.periodLabel[lang]}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] leading-snug mb-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveArtifact(artifact);
                          setZoomed(false);
                        }}
                        className="text-left hover:text-[#8B3A1E] transition-colors cursor-pointer"
                      >
                        {artifact.title[lang]}
                      </button>
                    </h3>
                    <p className="text-xs text-[#57534E] mb-3">{artifact.artistOrWorkshop[lang]}</p>
                    <p className="text-xs text-[#44403C] leading-relaxed line-clamp-3">
                      {artifact.story[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#EFECE6] flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#78716C] truncate">{artifact.gallery[lang]}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveArtifact(artifact);
                      setZoomed(false);
                    }}
                    className="font-semibold text-[#1C1917] hover:text-[#8B3A1E] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {lang === 'tr' ? 'Envanter Kartı →' : 'Inspect Record →'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Museum Accession Detail View Modal (Pattern B) */}
      {activeArtifact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeArtifact.title[lang]}
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
        >
          <div className="bg-[#FBF9F5] border border-[#D6CEBE] max-w-5xl w-full max-h-[92vh] overflow-y-auto">
            <div className="sticky top-0 z-10 bg-[#FBF9F5] border-b border-[#E2DDD3] px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#8B3A1E] tabular-nums">
                  {activeArtifact.accessionNumber}
                </span>
                <span aria-hidden="true" className="text-[#D6CEBE]">·</span>
                <span className="text-xs text-[#57534E]">{activeArtifact.gallery[lang]}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArtifact(null)}
                aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
                className="w-10 h-10 inline-flex items-center justify-center border border-[#D6CEBE] hover:bg-[#F2EFE9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* High-Resolution Viewer */}
              <div className="lg:col-span-6 bg-[#181615] p-6 flex flex-col justify-between min-h-[340px]">
                <div className="relative flex-1 overflow-auto flex items-center justify-center">
                  <MuseumImage
                    src={activeArtifact.image}
                    alt={activeArtifact.title[lang]}
                    className={`max-h-[460px] object-contain transition-transform duration-200 ${
                      zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                    }`}
                  />
                </div>
                <div className="pt-4 flex items-center justify-between text-xs text-[#D6CEBE]">
                  <span className="font-mono tabular-nums">{activeArtifact.dimensions}</span>
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/25 hover:bg-white/10 text-white cursor-pointer"
                  >
                    {zoomed ? (
                      <>
                        <ZoomOut className="w-3.5 h-3.5" />
                        <span>{lang === 'tr' ? '1x Görünüm' : 'Reset Zoom'}</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>{lang === 'tr' ? 'Yüksek Çözünürlük Yakınlaştır' : 'Zoom High-Res'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Accession Metadata Grid & Narrative */}
              <div className="lg:col-span-6 p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#8B3A1E] mb-1">
                    {activeArtifact.periodLabel[lang]}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-tight">
                    {activeArtifact.title[lang]}
                  </h3>
                </div>

                <dl className="divide-y divide-[#E2DDD3] border-t border-b border-[#E2DDD3] text-xs">
                  <div className="py-2.5 grid grid-cols-3 gap-2">
                    <dt className="font-mono uppercase text-[#78716C]">
                      {lang === 'tr' ? 'Envanter No' : 'Accession No.'}
                    </dt>
                    <dd className="col-span-2 font-mono text-[#1C1917] tabular-nums">
                      {activeArtifact.accessionNumber}
                    </dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-2">
                    <dt className="font-mono uppercase text-[#78716C]">
                      {lang === 'tr' ? 'Sanatçı / Atölye' : 'Maker / Workshop'}
                    </dt>
                    <dd className="col-span-2 text-[#1C1917]">
                      {activeArtifact.artistOrWorkshop[lang]}
                    </dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-2">
                    <dt className="font-mono uppercase text-[#78716C]">
                      {lang === 'tr' ? 'Tarih' : 'Date'}
                    </dt>
                    <dd className="col-span-2 text-[#1C1917]">{activeArtifact.dateCreated[lang]}</dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-2">
                    <dt className="font-mono uppercase text-[#78716C]">
                      {lang === 'tr' ? 'Teknik' : 'Medium'}
                    </dt>
                    <dd className="col-span-2 text-[#1C1917]">{activeArtifact.medium[lang]}</dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-2">
                    <dt className="font-mono uppercase text-[#78716C]">
                      {lang === 'tr' ? 'Ölçüler' : 'Dimensions'}
                    </dt>
                    <dd className="col-span-2 font-mono text-[#1C1917] tabular-nums">
                      {activeArtifact.dimensions}
                    </dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-2">
                    <dt className="font-mono uppercase text-[#78716C]">
                      {lang === 'tr' ? 'Köken / Arşiv' : 'Provenance'}
                    </dt>
                    <dd className="col-span-2 text-[#44403C] leading-relaxed">
                      {activeArtifact.provenance[lang]}
                    </dd>
                  </div>
                </dl>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#57534E] mb-2">
                    {lang === 'tr' ? 'Eserin Hikâyesi' : 'Curatorial Note'}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#292524]">
                    {activeArtifact.story[lang]}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectAudioTrack(activeArtifact.audioTrackId);
                      setActiveArtifact(null);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#1C1917] text-white hover:bg-[#8B3A1E] transition-colors cursor-pointer"
                  >
                    <Headphones className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'tr'
                        ? 'Sesli Rehberde Dinle'
                        : 'Listen in Audio Guide'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
