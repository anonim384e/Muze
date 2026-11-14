import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Accessibility,
  Camera,
  Clock,
  ExternalLink,
  Navigation,
  ParkingCircle,
  ShieldCheck,
  Ticket,
  Train,
} from 'lucide-react';
import {
  Language,
  MUSEUM_COORDINATES,
  TICKET_TIERS,
  TRANSIT_LANDMARKS,
  TransitLandmark,
} from '../data/museumData';

interface VisitPracticalSectionProps {
  lang: Language;
  onOpenTickets: () => void;
}

const MAPS_API_KEY: string =
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY ||
  (typeof __GMP_API_KEY__ !== 'undefined' ? __GMP_API_KEY__ : '');

interface RouteMetrics {
  distanceMeters: number;
  durationMillis: number;
  originName: string;
  mode: string;
}

interface MapPolyline {
  setMap: (map: unknown) => void;
  setOptions: (options: {
    strokeColor?: string;
    strokeWeight?: number;
    strokeOpacity?: number;
  }) => void;
}

const RouteOverlay: React.FC<{
  originLandmark: TransitLandmark | null;
  travelMode: 'WALKING' | 'DRIVING' | 'TRANSIT';
  lang: Language;
  onRouteComputed: (metrics: RouteMetrics | null, errorMsg: string | null) => void;
}> = ({ originLandmark, travelMode, lang, onRouteComputed }) => {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const polylinesRef = useRef<MapPolyline[]>([]);
  const onRouteComputedRef = useRef(onRouteComputed);
  onRouteComputedRef.current = onRouteComputed;

  useEffect(() => {
    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];

    if (!originLandmark || !routesLib || !map) {
      onRouteComputedRef.current(null, null);
      return;
    }

    if (originLandmark.id === 'museum-main') {
      map.panTo(MUSEUM_COORDINATES);
      map.setZoom(16);
      onRouteComputedRef.current(null, null);
      return;
    }

    let cancelled = false;
    const request = {
      origin: originLandmark.position,
      destination: MUSEUM_COORDINATES,
      travelMode,
      fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
    };

    const RouteClass = routesLib.Route as unknown as {
      computeRoutes: (req: unknown) => Promise<{ routes: Array<any> }>;
    };

    RouteClass.computeRoutes(request)
      .then(({ routes }) => {
        if (cancelled) return;
        if (!routes || routes.length === 0) {
          onRouteComputedRef.current(
            null,
            lang === 'tr' ? 'Bu mod için rota bulunamadı.' : 'No route found for this mode.'
          );
          return;
        }
        const primaryRoute = routes[0];
        const newPolylines: MapPolyline[] = primaryRoute.createPolylines();
        newPolylines.forEach((polyline) => {
          polyline.setOptions({
            strokeColor: '#8B3A1E',
            strokeWeight: 5,
            strokeOpacity: 0.9,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport);
        }

        onRouteComputedRef.current(
          {
            distanceMeters: primaryRoute.distanceMeters ?? 0,
            durationMillis: primaryRoute.durationMillis ?? 0,
            originName: originLandmark.name[lang],
            mode: travelMode,
          },
          null
        );
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onRouteComputedRef.current(
          null,
          lang === 'tr'
            ? 'Rota bilgisi şu anda hesaplanamadı. Yine de Google Haritalar üzerinden yol tarifi alabilirsiniz.'
            : 'Unable to compute route right now. You can still open directions directly in Google Maps.'
        );
      });

    return () => {
      cancelled = true;
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, [originLandmark, travelMode, routesLib, map, lang]);

  return null;
};

const LandmarkMarker: React.FC<{
  landmark: TransitLandmark;
  lang: Language;
  isSelected: boolean;
  onSelect: (lm: TransitLandmark) => void;
  onCloseInfo: () => void;
}> = ({ landmark, lang, isSelected, onSelect, onCloseInfo }) => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const isMuseum = landmark.type === 'museum';

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={landmark.position}
        title={landmark.name[lang]}
        onClick={() => onSelect(landmark)}
      >
        <Pin
          background={isMuseum ? '#8B3A1E' : isSelected ? '#1C1917' : '#1D3557'}
          borderColor="#FBF9F5"
          glyphColor="#FBF9F5"
          scale={isMuseum ? 1.25 : isSelected ? 1.15 : 0.95}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={onCloseInfo}
        >
          <div className="p-1 text-[#1C1917] font-sans">
            <p className="font-semibold text-sm leading-snug">{landmark.name[lang]}</p>
            <p className="text-xs text-[#8B3A1E] font-medium mt-0.5">
              {landmark.distance[lang]}
            </p>
            <p className="text-xs text-[#44403C] mt-1 leading-relaxed">
              {landmark.detail[lang]}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const MuseumGoogleMapCanvas: React.FC<{
  lang: Language;
  selectedLandmark: TransitLandmark | null;
  onSelectLandmark: (lm: TransitLandmark | null) => void;
  routeOrigin: TransitLandmark | null;
  travelMode: 'WALKING' | 'DRIVING' | 'TRANSIT';
  onRouteComputed: (metrics: RouteMetrics | null, errorMsg: string | null) => void;
}> = ({
  lang,
  selectedLandmark,
  onSelectLandmark,
  routeOrigin,
  travelMode,
  onRouteComputed,
}) => {
  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={MUSEUM_COORDINATES}
      defaultZoom={16}
      gestureHandling="greedy"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      {TRANSIT_LANDMARKS.map((lm) => (
        <LandmarkMarker
          key={lm.id}
          landmark={lm}
          lang={lang}
          isSelected={selectedLandmark?.id === lm.id}
          onSelect={(clicked) => onSelectLandmark(clicked)}
          onCloseInfo={() => onSelectLandmark(null)}
        />
      ))}

      <RouteOverlay
        originLandmark={routeOrigin}
        travelMode={travelMode}
        lang={lang}
        onRouteComputed={onRouteComputed}
      />
    </GoogleMap>
  );
};

export const VisitPracticalSection: React.FC<VisitPracticalSectionProps> = ({
  lang,
  onOpenTickets,
}) => {
  const [selectedLandmark, setSelectedLandmark] = useState<TransitLandmark | null>(
    TRANSIT_LANDMARKS[0]
  );
  const [routeOrigin, setRouteOrigin] = useState<TransitLandmark | null>(null);
  const [travelMode, setTravelMode] = useState<'WALKING' | 'DRIVING' | 'TRANSIT'>('WALKING');
  const [routeMetrics, setRouteMetrics] = useState<RouteMetrics | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);

  const handleRouteComputed = React.useCallback(
    (metrics: RouteMetrics | null, errorMsg: string | null) => {
      setRouteMetrics(metrics);
      setRouteError(errorMsg);
    },
    []
  );

  const triggerRouteFromLandmark = (lm: TransitLandmark) => {
    setSelectedLandmark(lm);
    if (lm.id === 'museum-main') {
      setRouteOrigin(null);
      return;
    }
    setTravelMode(lm.travelMode);
    setRouteOrigin(lm);
  };

  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${MUSEUM_COORDINATES.lat},${MUSEUM_COORDINATES.lng}`;

  const accessibilityItems =
    lang === 'tr'
      ? [
          {
            title: 'Basamaksız Giriş & Geniş Asansörler',
            desc: 'Rıhtım kapısından tüm sergi salonlarına, oditoryuma ve teras kafeye %5 eğimli rampa ve Braille tuşlu asansörlerle kesintisiz erişim sağlanır.',
          },
          {
            title: 'Ücretsiz Tekerlekli Sandalye & Bebek Arabası',
            desc: 'Ana giriş danışma bankosundan kimlik ibrazı olmaksızın ücretsiz tekerlekli sandalye, yürüteç ve bebek arabası temin edilebilir.',
          },
          {
            title: 'Sesli Betimleme & Türk İşaret Dili',
            desc: 'Tüm kalıcı ve süreli sergilerde görme engelli ziyaretçiler için sesli betimleme modu, işitme engelli ziyaretçiler için TİD video anlatımları sunulur.',
          },
          {
            title: 'Dokunsal İstasyonlar & Duyusal Saatler',
            desc: 'Ana Salon A’da 3B kabartma kopyalar ve Braille plakalar yer alır. Her Salı 10:00–12:00 arası düşük ses ve ışıkla Duyusal Hassasiyet Saatidir.',
          },
        ]
      : [
          {
            title: 'Step-Free Entry & Wide Elevators',
            desc: 'Continuous barrier-free access from the waterfront entrance to every gallery floor, auditorium, and terrace café via tactile ramps and Braille lifts.',
          },
          {
            title: 'Complimentary Wheelchairs & Strollers',
            desc: 'Manual wheelchairs, walkers, and strollers are available free of charge at the Main Lobby Desk throughout opening hours.',
          },
          {
            title: 'Audio Description & Sign Language',
            desc: 'Our digital guide includes dedicated Audio Description tracks for blind visitors and Turkish Sign Language video interpretation.',
          },
          {
            title: 'Tactile Replicas & Sensory Hours',
            desc: 'Main Hall A features touchable 3D stone relief replicas and Braille labels. Tuesdays 10:00–12:00 offer quiet, reduced-stimulus viewing.',
          },
        ];

  const rulesList =
    lang === 'tr'
      ? [
          {
            title: 'Fotoğraf ve Video Çekimi',
            desc: 'Kişisel kullanım amaçlı, flaşsız, tripod ve selfie çubuğu kullanılmadan fotoğraf çekimi serbesttir. Ticari çekimler için Basın Ofisi izni gereklidir.',
          },
          {
            title: 'Vestiyer ve Çanta Bırakma',
            desc: '30 × 40 cm boyutunu aşan sırt çantaları, büyük çantalar ve şemsiyeler giriş katındaki ücretsiz kilitli vestiyere bırakılmalıdır.',
          },
          {
            title: 'Yiyecek ve İçecek Kısıtlaması',
            desc: 'Eser koruma standartları gereği sergi salonlarına kapalı su şişesi dışında yiyecek ve içecek alınmaz. Kafe Boğaziçi teras katında açıktır.',
          },
          {
            title: 'Eser Güvenliği ve Ziyaret Adabı',
            desc: 'Dokunsal replikalar dışındaki eserlere ve vitrin camlarına dokunulmamalı, minimum 50 cm güvenlik mesafesi korunmalıdır.',
          },
        ]
      : [
          {
            title: 'Photography & Filming',
            desc: 'Personal, non-flash photography without tripods or selfie sticks is permitted in permanent and temporary galleries unless marked otherwise.',
          },
          {
            title: 'Cloakroom & Bag Check',
            desc: 'Backpacks exceeding 30 × 40 cm, large parcels, and wet umbrellas must be stored in the complimentary ground-floor cloakroom.',
          },
          {
            title: 'Food & Beverage Policy',
            desc: 'To safeguard conservation microclimates, food and open beverages are not permitted inside galleries. Sealed water bottles are allowed.',
          },
          {
            title: 'Artwork Protection',
            desc: 'Please refrain from touching artworks or glass vitrines outside designated tactile study stations and maintain a 50 cm viewing distance.',
          },
        ];

  return (
    <section id="ziyaret" className="py-16 lg:py-24 border-b border-[#E2DDD3] bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[#8B3A1E] mb-2">
            {lang === 'tr' ? '01. Ziyaret ve Pratik Bilgiler' : '01. Visit & Practical Information'}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance">
            {lang === 'tr'
              ? 'Ziyaretinizi Planlayın: Saatler, Biletler, Erişilebilirlik ve Ulaşım'
              : 'Plan Your Visit: Hours, Admission, Accessibility & Directions'}
          </h2>
        </div>

        {/* Hours & Holidays + Ticket Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          {/* Opening Hours & Holidays */}
          <div className="lg:col-span-5 border border-[#E2DDD3] bg-[#F2EFE9]/50 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <Clock className="w-5 h-5 text-[#8B3A1E]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                {lang === 'tr'
                  ? 'Ziyaret Saatleri ve Resmi Tatiller'
                  : 'Opening Hours & Holiday Schedule'}
              </h3>
            </div>

            <dl className="divide-y divide-[#E2DDD3] text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#44403C]">
                  {lang === 'tr' ? 'Salı – Çarşamba – Cuma' : 'Tuesday – Wednesday – Friday'}
                </dt>
                <dd className="font-mono font-medium text-[#1C1917] tabular-nums">10:00 – 19:00</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#44403C] font-medium">
                  {lang === 'tr' ? 'Perşembe (Geç Kapanış)' : 'Thursday (Late Evening)'}
                </dt>
                <dd className="font-mono font-medium text-[#8B3A1E] tabular-nums">10:00 – 21:00</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#44403C]">
                  {lang === 'tr' ? 'Cumartesi – Pazar' : 'Saturday – Sunday'}
                </dt>
                <dd className="font-mono font-medium text-[#1C1917] tabular-nums">10:00 – 19:00</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#44403C]">{lang === 'tr' ? 'Pazartesi' : 'Monday'}</dt>
                <dd className="font-medium text-[#78716C]">
                  {lang === 'tr' ? 'Kapalı (Bakım Günü)' : 'Closed'}
                </dd>
              </div>
            </dl>

            <div className="mt-6 pt-5 border-t border-[#D6CEBE] space-y-2 text-xs text-[#44403C] leading-relaxed">
              <p className="font-semibold text-[#1C1917] uppercase tracking-wider font-mono">
                {lang === 'tr' ? 'Resmi Tatil Düzenlemeleri' : 'Public Holiday Arrangements'}
              </p>
              <p>
                {lang === 'tr'
                  ? '• 1 Ocak ve Ramazan/Kurban Bayramlarının 1. günü müze kapalıdır; bayramların 2. ve 3. günleri 12:00 – 19:00 arası açıktır.'
                  : '• Closed on January 1 and the first day of religious holidays; open 12:00 – 19:00 on remaining holiday days.'}
              </p>
              <p>
                {lang === 'tr'
                  ? '• 23 Nisan, 19 Mayıs, 30 Ağustos ve 29 Ekim ulusal bayramlarında 10:00 – 18:00 arası açık olup öğrenciler ücretsiz ziyaret edebilir.'
                  : '• Open 10:00 – 18:00 on national holidays (Apr 23, May 19, Aug 30, Oct 29) with complimentary student admission.'}
              </p>
              <p className="text-[#78716C]">
                {lang === 'tr'
                  ? 'Gişe kapanışı ve son giriş ziyaret bitiminden 45 dakika öncedir.'
                  : 'Last admission and ticket desk closure is 45 minutes prior to closing.'}
              </p>
            </div>
          </div>

          {/* Admission Fees & Direct Online Ticket Action */}
          <div className="lg:col-span-7 border border-[#E2DDD3] bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <Ticket className="w-5 h-5 text-[#8B3A1E]" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                    {lang === 'tr' ? 'Güncel Bilet Ücretleri' : 'Current Admission Fees'}
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#57534E]">
                  {lang === 'tr' ? 'MüzeKart Geçerlidir' : 'MuseumPass Accepted'}
                </span>
              </div>

              <div className="divide-y divide-[#E2DDD3]">
                {TICKET_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className="py-3.5 flex items-start justify-between gap-4 text-sm"
                  >
                    <div>
                      <p className="font-medium text-[#1C1917]">{tier.name[lang]}</p>
                      <p className="text-xs text-[#57534E] mt-0.5">{tier.subtitle[lang]}</p>
                    </div>
                    <span className="font-mono font-semibold text-[#1C1917] tabular-nums shrink-0">
                      {tier.priceLabel[lang]}
                    </span>
                  </div>
                ))}
                <div className="py-3.5 flex items-start justify-between gap-4 text-sm">
                  <div>
                    <p className="font-medium text-[#1C1917]">
                      {lang === 'tr'
                        ? '12 Yaş Altı, Engelli Ziyaretçi + 1 Refakatçi, ICOM'
                        : 'Under 12, Visitors with Disabilities + Companion, ICOM'}
                    </p>
                    <p className="text-xs text-[#57534E] mt-0.5">
                      {lang === 'tr'
                        ? 'Danışmadan ücretsiz zamanlı giriş kartı alabilirsiniz'
                        : 'Complimentary timed-entry pass issued at lobby desk'}
                    </p>
                  </div>
                  <span className="font-mono font-semibold text-[#14532D] shrink-0">
                    {lang === 'tr' ? 'Ücretsiz' : 'Free'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E2DDD3] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#57534E] max-w-md">
                {lang === 'tr'
                  ? 'Gişede sıra beklemeden QR kodlu giriş kartınızı hemen oluşturabilirsiniz.'
                  : 'Skip ticket lines by generating your timed QR admission pass online.'}
              </p>
              <button
                type="button"
                onClick={onOpenTickets}
                className="px-5 py-3 min-h-[44px] text-sm font-medium text-white bg-[#8B3A1E] hover:bg-[#702D16] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {lang === 'tr' ? 'Online Bilet Modülünü Aç' : 'Open Online Ticketing'}
              </button>
            </div>
          </div>
        </div>

        {/* Accessibility & Museum Rules Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {/* Accessibility */}
          <div id="erisilebilirlik" className="border border-[#E2DDD3] bg-[#F2EFE9]/50 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-6">
              <Accessibility className="w-5 h-5 text-[#1D3557]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                {lang === 'tr' ? 'Erişilebilirlik Olanakları' : 'Accessibility Services'}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {accessibilityItems.map((item) => (
                <div key={item.title} className="bg-white border border-[#E2DDD3] p-4">
                  <h4 className="text-sm font-semibold text-[#1C1917] mb-1.5">{item.title}</h4>
                  <p className="text-xs text-[#44403C] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Museum Rules */}
          <div id="kurallar" className="border border-[#E2DDD3] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-6">
              <ShieldCheck className="w-5 h-5 text-[#8B3A1E]" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                {lang === 'tr' ? 'Müze Ziyaret Kuralları' : 'Museum Visitor Rules'}
              </h3>
            </div>
            <div className="divide-y divide-[#E2DDD3]">
              {rulesList.map((rule) => (
                <div key={rule.title} className="py-3.5 first:pt-0 last:pb-0">
                  <h4 className="text-sm font-semibold text-[#1C1917] flex items-center gap-2">
                    <Camera className="w-3.5 h-3.5 text-[#78716C] shrink-0" aria-hidden="true" />
                    <span>{rule.title}</span>
                  </h4>
                  <p className="text-xs text-[#44403C] mt-1 leading-relaxed">{rule.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transit, Parking & Interactive Google Map */}
        <div id="ulasim" className="border border-[#E2DDD3] bg-white">
          <div className="p-6 sm:p-8 border-b border-[#E2DDD3] flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#8B3A1E] mb-1.5">
                {lang === 'tr' ? 'Ulaşım ve Etkileşimli Harita' : 'Directions & Interactive Map'}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                {lang === 'tr'
                  ? 'Kemankeş Karamustafa Paşa Mah., Rıhtım Cad. No: 42, Karaköy / İstanbul'
                  : 'Kemankeş Karamustafa Paşa, Rıhtım St. No: 42, Karaköy / Istanbul'}
              </h3>
            </div>

            <a
              href={googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-xs font-medium text-[#1C1917] border border-[#C9C1B2] bg-[#FBF9F5] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap shrink-0"
            >
              <Navigation className="w-3.5 h-3.5 text-[#8B3A1E]" aria-hidden="true" />
              <span>
                {lang === 'tr' ? 'Google Haritalar’da Yol Tarifi' : 'Open in Google Maps'}
              </span>
              <ExternalLink className="w-3 h-3 text-[#78716C]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Transit & Parking Interactive List */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E2DDD3] p-6 space-y-4 bg-[#FBF9F5]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#57534E]">
                  {lang === 'tr'
                    ? 'Haritada Rota Çizmek İçin Durak Seçin'
                    : 'Select a Hub to Plot Route to Museum'}
                </p>
              </div>

              <div className="space-y-2.5">
                {TRANSIT_LANDMARKS.map((lm) => {
                  const isActive = selectedLandmark?.id === lm.id;
                  const isRoutingFrom = routeOrigin?.id === lm.id;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => triggerRouteFromLandmark(lm)}
                      className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#8B3A1E] bg-white'
                          : 'border-[#E2DDD3] bg-[#F2EFE9]/50 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {lm.type === 'parking' ? (
                            <ParkingCircle className="w-4 h-4 text-[#1D3557] shrink-0" />
                          ) : (
                            <Train className="w-4 h-4 text-[#8B3A1E] shrink-0" />
                          )}
                          <span className="text-sm font-semibold text-[#1C1917]">
                            {lm.name[lang]}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-[#8B3A1E] tabular-nums shrink-0">
                          {lm.distance[lang]}
                        </span>
                      </div>
                      <p className="text-xs text-[#57534E] mt-1 leading-relaxed pl-6">
                        {lm.detail[lang]}
                      </p>
                      {lm.id !== 'museum-main' && (
                        <p className="text-[11px] font-medium text-[#1D3557] mt-1.5 pl-6">
                          {isRoutingFrom
                            ? lang === 'tr'
                              ? 'Haritada aktif rota gösteriliyor'
                              : 'Active route shown on map'
                            : lang === 'tr'
                            ? 'Rota hesapla →'
                            : 'Calculate route →'}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Computed Route Summary */}
              {routeMetrics && (
                <div className="p-3.5 border border-[#8B3A1E] bg-[#F2EFE9] text-xs space-y-1">
                  <p className="font-semibold text-[#1C1917]">
                    {lang === 'tr' ? 'Hesaplanan Rota:' : 'Computed Route:'} {routeMetrics.originName} →{' '}
                    {lang === 'tr' ? 'Müze' : 'Museum'}
                  </p>
                  <p className="font-mono text-[#44403C] tabular-nums">
                    {lang === 'tr' ? 'Mesafe:' : 'Distance:'}{' '}
                    {(routeMetrics.distanceMeters / 1000).toFixed(2)} km ·{' '}
                    {lang === 'tr' ? 'Süre:' : 'Duration:'}{' '}
                    {Math.max(1, Math.round(routeMetrics.durationMillis / 60000))}{' '}
                    {lang === 'tr' ? 'dk' : 'min'} ({routeMetrics.mode})
                  </p>
                </div>
              )}

              {routeError && (
                <p className="text-xs text-[#8B3A1E] bg-[#F2EFE9] border border-[#D6CEBE] p-3">
                  {routeError}
                </p>
              )}
            </div>

            {/* Interactive Google Map Viewport */}
            <div className="lg:col-span-7 relative h-[420px] lg:h-[540px] bg-[#EBE6DF]">
              {MAPS_API_KEY ? (
                <APIProvider
                  apiKey={MAPS_API_KEY}
                  language={lang}
                  region="TR"
                  libraries={['marker', 'routes']}
                >
                  <MuseumGoogleMapCanvas
                    lang={lang}
                    selectedLandmark={selectedLandmark}
                    onSelectLandmark={setSelectedLandmark}
                    routeOrigin={routeOrigin}
                    travelMode={travelMode}
                    onRouteComputed={handleRouteComputed}
                  />
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <Navigation className="w-8 h-8 text-[#8B3A1E] mb-3" />
                  <p className="font-serif text-xl font-semibold text-[#1C1917]">
                    {(selectedLandmark || TRANSIT_LANDMARKS[0]).name[lang]}
                  </p>
                  <p className="text-xs text-[#57534E] max-w-md mt-2 mb-4">
                    {(selectedLandmark || TRANSIT_LANDMARKS[0]).detail[lang]}
                  </p>
                  <a
                    href={googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-xs font-medium text-white bg-[#1C1917] hover:bg-[#8B3A1E]"
                  >
                    {lang === 'tr' ? 'Google Haritalar’da Aç' : 'Open in Google Maps'}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
