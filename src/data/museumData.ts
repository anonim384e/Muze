import heroFacadeImg from '../assets/images/museum_hero_facade_1794658550910.jpg';
import anatoliaHallImg from '../assets/images/exhibition_anatolia_hall_1794658551439.jpg';
import contemporaryWingImg from '../assets/images/exhibition_contemporary_wing_1794658552593.jpg';
import iznikLampImg from '../assets/images/artifact_iznik_lamp_1794658552810.jpg';
import marbleBustImg from '../assets/images/artifact_marble_sculpture_1794658553895.jpg';
import brassAstrolabeImg from '../assets/images/artifact_brass_astrolabe_1794658553380.jpg';

export type Language = 'tr' | 'en';

export interface BilingualText {
  tr: string;
  en: string;
}

export const MUSEUM_IMAGES = {
  heroFacade: heroFacadeImg,
  anatoliaHall: anatoliaHallImg,
  contemporaryWing: contemporaryWingImg,
  iznikLamp: iznikLampImg,
  marbleBust: marbleBustImg,
  brassAstrolabe: brassAstrolabeImg,
};

export const MUSEUM_COORDINATES = {
  lat: 41.0235,
  lng: 28.9765,
};

export interface TransitLandmark {
  id: string;
  type: 'museum' | 'accessible' | 'tram' | 'metro' | 'ferry' | 'parking';
  position: { lat: number; lng: number };
  name: BilingualText;
  distance: BilingualText;
  detail: BilingualText;
  travelMode: 'WALKING' | 'TRANSIT' | 'DRIVING';
}

export const TRANSIT_LANDMARKS: TransitLandmark[] = [
  {
    id: 'museum-main',
    type: 'museum',
    position: { lat: 41.0235, lng: 28.9765 },
    name: {
      tr: 'Boğaziçi Müzesi — Ana Giriş',
      en: 'Bosphorus Museum — Main Entrance',
    },
    distance: { tr: 'Varış Noktası', en: 'Destination' },
    detail: {
      tr: 'Kemankeş Karamustafa Paşa Mah., Rıhtım Cad. No: 42, Karaköy / Beyoğlu',
      en: 'Kemankeş Karamustafa Paşa, Rıhtım St. No: 42, Karaköy / Beyoğlu',
    },
    travelMode: 'WALKING',
  },
  {
    id: 'accessible-gate',
    type: 'accessible',
    position: { lat: 41.0238, lng: 28.9761 },
    name: {
      tr: 'Basamaksız Engelsiz Giriş & Asansör',
      en: 'Step-Free Accessible Entrance & Lift',
    },
    distance: { tr: 'Batı Avlu Kapısı', en: 'West Courtyard Gate' },
    detail: {
      tr: 'Engelli araç indirme cebi, ücretsiz tekerlekli sandalye ve sesli betimleme deskleri.',
      en: 'Accessible drop-off bay, complimentary wheelchairs, and audio-description desk.',
    },
    travelMode: 'WALKING',
  },
  {
    id: 'karakoy-pier',
    type: 'ferry',
    position: { lat: 41.0218, lng: 28.9756 },
    name: {
      tr: 'Karaköy Vapur İskelesi',
      en: 'Karaköy Ferry Pier',
    },
    distance: { tr: '2 dk yürüme · 190 m', en: '2 min walk · 190 m' },
    detail: {
      tr: 'Kadıköy, Üsküdar ve Bostancı Şehir Hatları seferleri doğrudan rıhtıma bağlanır.',
      en: 'Direct ferry connections from Kadıköy, Üsküdar, and Bostancı piers.',
    },
    travelMode: 'WALKING',
  },
  {
    id: 'karakoy-tram',
    type: 'tram',
    position: { lat: 41.0226, lng: 28.9746 },
    name: {
      tr: 'T1 Karaköy Tramvay Durağı',
      en: 'T1 Karaköy Tram Stop',
    },
    distance: { tr: '3 dk yürüme · 240 m', en: '3 min walk · 240 m' },
    detail: {
      tr: 'Kabataş – Bağcılar hattı; Sultanahmet ve Eminönü yönünden kesintisiz ulaşım.',
      en: 'Kabataş – Bağcılar line; direct access from Sultanahmet and Eminönü.',
    },
    travelMode: 'WALKING',
  },
  {
    id: 'sishane-metro',
    type: 'metro',
    position: { lat: 41.0282, lng: 28.9735 },
    name: {
      tr: 'M2 Şişhane Metro İstasyonu',
      en: 'M2 Şişhane Metro Station',
    },
    distance: { tr: '8 dk yürüme · 620 m', en: '8 min walk · 620 m' },
    detail: {
      tr: 'Yenikapı – Hacıosman metro hattı çıkışı ve tarihi Tünel füniküler bağlantısı.',
      en: 'Yenikapı – Hacıosman metro exit and historic Tünel funicular connection.',
    },
    travelMode: 'WALKING',
  },
  {
    id: 'galataport-parking',
    type: 'parking',
    position: { lat: 41.0249, lng: 28.9802 },
    name: {
      tr: 'Rıhtım Yeraltı Otoparkı',
      en: 'Waterfront Underground Garage',
    },
    distance: { tr: '4 dk yürüme · 320 m', en: '4 min walk · 320 m' },
    detail: {
      tr: '7/24 açık, 1.200 araç kapasiteli. Müze biletiyle ilk 3 saat %50 indirimli.',
      en: 'Open 24/7, 1,200 spaces. 50% discount for first 3 hours with museum ticket.',
    },
    travelMode: 'DRIVING',
  },
];

export interface TicketTier {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  price: number;
  priceLabel: BilingualText;
}

export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'adult',
    name: { tr: 'Tam Bilet', en: 'Adult Admission' },
    subtitle: {
      tr: 'Tüm kalıcı ve süreli sergi salonlarına tam gün giriş',
      en: 'Full-day access to all permanent and temporary galleries',
    },
    price: 350,
    priceLabel: { tr: '₺350', en: '₺350' },
  },
  {
    id: 'reduced',
    name: { tr: 'İndirimli (Öğrenci / 65+ / Öğretmen)', en: 'Reduced (Student / 65+ / Educator)' },
    subtitle: {
      tr: 'Girişte geçerli kimlik ibrazı gerektirir',
      en: 'Valid student, senior, or educator ID required at entry',
    },
    price: 175,
    priceLabel: { tr: '₺175', en: '₺175' },
  },
  {
    id: 'family',
    name: { tr: 'Aile Paketi (2 Yetişkin + 2 Çocuk)', en: 'Family Pass (2 Adults + 2 Children)' },
    subtitle: {
      tr: 'Çocuk etkinlik kitapçığı dahildir',
      en: 'Includes illustrated family discovery booklet',
    },
    price: 620,
    priceLabel: { tr: '₺620', en: '₺620' },
  },
  {
    id: 'audio',
    name: { tr: 'Sesli Rehber Cihazı Eklentisi', en: 'Audio Guide Handset Add-on' },
    subtitle: {
      tr: 'TR / EN / İşaret Dili & Sesli Betimleme destekli',
      en: 'Includes TR / EN narration and Audio Description track',
    },
    price: 90,
    priceLabel: { tr: '₺90', en: '₺90' },
  },
];

export interface Exhibition {
  id: string;
  status: 'current' | 'permanent' | 'upcoming';
  wing: BilingualText;
  dates: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  curator: BilingualText;
  image: string;
  summary: BilingualText;
  essay: BilingualText;
  highlights: BilingualText[];
}

export const EXHIBITIONS: Exhibition[] = [
  {
    id: 'anatolia-stone-light',
    status: 'current',
    wing: { tr: 'Ana Salon A · Kat 1', en: 'Main Hall A · Floor 1' },
    dates: { tr: '18 Ekim 2026 – 28 Mart 2027', en: '18 Oct 2026 – 28 Mar 2027' },
    title: {
      tr: 'Işığın Taşı: Anadolu’da Mermer ve Hikâye',
      en: 'Stone of Light: Marble & Narrative in Anatolia',
    },
    subtitle: {
      tr: 'Geç Hitit kabartmalarından Helenistik anıtsal portrelere üç bin yıllık yontu geleneği',
      en: 'Three millennia of sculpted stone from Neo-Hittite reliefs to Hellenistic portraiture',
    },
    curator: { tr: 'Küratör: Prof. Dr. Selin Karahan', en: 'Curated by Prof. Dr. Selin Karahan' },
    image: MUSEUM_IMAGES.anatoliaHall,
    summary: {
      tr: 'Anadolu coğrafyasının kalker, bazalt ve Prokonnesos mermeri üzerinden kurduğu görsel hafızayı 64 nadide eser ve yeni ışık enstalasyonlarıyla bir araya getiriyor.',
      en: 'Bringing together 64 rare architectural reliefs and portraits, this retrospective examines how Anatolian stonemasons shaped memory in limestone, basalt, and Proconnesian marble.',
    },
    essay: {
      tr: 'Anadolu’nun taş ustaları için yüzey yalnızca bir taşıyıcı değil, ışığı yakalayan ve sesi yankılayan canlı bir mimari kabuktu. Karkamış ve Maraş çevresinden çıkan bazalt ortostatlar, yüzyıllar sonra Marmara Adası’nın yarı saydam mermerleriyle buluştuğunda ortaya hem törensel hem de gündelik bir anlatı dili çıktı. Sergi salonundaki kontrollü gün ışığı ve sıcak yönlü aydınlatma, ziyaretçinin günün saatine göre kabartmalardaki derinlik değişimini doğrudan deneyimlemesini sağlıyor.',
      en: 'For the stone workshops of Anatolia, the carved plane was never merely a decorative surface; it functioned as a living architectural vessel tuned to shifting daylight. When Neo-Hittite basalt orthostats converse across centuries with translucent Proconnesian marble, a shared grammar of civic ritual and quiet portraiture emerges. Tuned directional lighting inside Hall A allows visitors to witness how relief depth transforms across angles.',
    },
    highlights: [
      { tr: '64 arkeolojik taş kabartma ve yazıt', en: '64 archaeological stone reliefs and inscriptions' },
      { tr: 'Dokunsal 3B replika istasyonu (Erişilebilir)', en: 'Tactile 3D replica station (Accessible)' },
      { tr: 'Küratör sesli anlatımı: Parça #01–#18', en: 'Curator audio commentary: Tracks #01–#18' },
    ],
  },
  {
    id: 'cobalt-and-earth',
    status: 'current',
    wing: { tr: 'Çağdaş Kanat · Kat 2', en: 'Contemporary Wing · Floor 2' },
    dates: { tr: '05 Kasım 2026 – 14 Haziran 2027', en: '05 Nov 2026 – 14 Jun 2027' },
    title: {
      tr: 'Boğaziçi’nde Kobalt ve Toprak',
      en: 'Cobalt & Earth on the Bosphorus',
    },
    subtitle: {
      tr: 'Anıtsal seramik heykeller ve İznik sır geleneğinin çağdaş yorumları',
      en: 'Monumental ceramic sculpture and contemporary dialogues with Iznik glaze',
    },
    curator: { tr: 'Küratör: Kerem Altan', en: 'Curated by Kerem Altan' },
    image: MUSEUM_IMAGES.contemporaryWing,
    summary: {
      tr: 'On dört çağdaş sanatçının ham kil, kuvars hamuru ve kobalt oksit pigmentleriyle ürettiği mekâna özgü büyük ölçekli yerleştirmeler gün ışığı alan kuzey galerisinde sergileniyor.',
      en: 'Fourteen contemporary artists respond to traditional quartz-frit ceramic chemistry through site-specific monumental sculptures under the museum’s vaulted north skylight.',
    },
    essay: {
      tr: 'İznik atölyelerinin 16. yüzyılda geliştirdiği beyaz kuvars astarı ve derin kobalt mavisi, bugün yalnızca müze vitrinlerinde korunan tarihsel bir formül değil; çağdaş heykeltıraşların strüktürel gerilimi araştırdığı bir malzemeye dönüşüyor. Serginin merkezinde yer alan sekiz metrelik modüler seramik kule, fırınlama sırasındaki ısı izlerini ve sırrın akışkan doğasını gizlemeden görünür kılıyor.',
      en: 'The quartz-based slip and vibrant cobalt oxides perfected by 16th-century Iznik kilns are no longer confined to archival vitrines. In this exhibition, contemporary sculptors test structural tension, kiln scars, and vitreous glaze pooling across monumental scales, anchored by an eight-meter modular ceramic tower in the vaulted gallery.',
    },
    highlights: [
      { tr: '14 sanatçıdan 28 mekâna özgü yerleştirme', en: '28 site-specific installations by 14 artists' },
      { tr: 'Hafta sonu kil ve sır atölyesi bağlantısı', en: 'Connected weekend clay & glaze workshops' },
      { tr: 'Yüksek çözünürlüklü 360° sanal tur desteği', en: 'Full 360° virtual gallery panorama available' },
    ],
  },
  {
    id: 'permanent-mediterranean-crossroads',
    status: 'permanent',
    wing: { tr: 'Kalıcı Koleksiyon · Kat 0–1', en: 'Permanent Collection · Floors 0–1' },
    dates: { tr: 'Sürekli Sergi', en: 'Ongoing Permanent Exhibition' },
    title: {
      tr: 'Kalıcı Koleksiyon: Denizler Kavşağında Zanaat ve Bilim',
      en: 'Permanent Collection: Craft & Science at the Crossroads',
    },
    subtitle: {
      tr: 'İznik çinileri, Osmanlı astronomi aletleri, el yazmaları ve Bizans sikkeleri',
      en: 'Iznik ceramics, Ottoman astronomical instruments, manuscripts, and Byzantine coinage',
    },
    curator: { tr: 'Baş Küratörlük Arşivi', en: 'Chief Curatorial Archive' },
    image: MUSEUM_IMAGES.brassAstrolabe,
    summary: {
      tr: 'Müzenin ana çekirdeğini oluşturan 1.400 eserlik kalıcı koleksiyon; bilimsel aletler, nadide cilt sanatları ve Akdeniz ticaret ağlarının maddi kültürünü kronolojik bir akışla sunar.',
      en: 'Drawing from the museum’s core 1,400-object archive, the permanent galleries trace maritime exchange, astronomical instrumentation, and manuscript illumination across empires.',
    },
    essay: {
      tr: 'Karaköy rıhtımının yüzyıllar boyunca Akdeniz ve Karadeniz gemilerini ağırlayan konumu, kalıcı koleksiyonumuzun kurgusuna doğrudan ilham verir. Her vitrin; bir usturlabın pirinç dişlilerinden bir kandilin mercan kırmızısı sırrına kadar farklı kültürlerin aynı atölyede nasıl teknik bilgi paylaştığını belgeler.',
      en: 'Situated directly along Karaköy’s historic maritime quay, the permanent collection reflects centuries of exchange between Mediterranean and Black Sea port cities. Each gallery case pairs technical instruments with decorative arts to reveal shared workshop lineages.',
    },
    highlights: [
      { tr: '420 seçkin eser tüm yıl ziyarete açık', en: '420 flagship objects on view year-round' },
      { tr: 'Tam kapsamlı TR / EN sesli rehber', en: 'Complete bilingual TR / EN audio guide' },
      { tr: 'İklim kontrollü düşük ışıklı yazma galerisi', en: 'Climate-controlled low-lux manuscript room' },
    ],
  },
  {
    id: 'upcoming-cartographers',
    status: 'upcoming',
    wing: { tr: 'Kuzey Galeri · Kat 2', en: 'North Gallery · Floor 2' },
    dates: { tr: '15 Nisan 2027 – 19 Eylül 2027', en: '15 Apr 2027 – 19 Sep 2027' },
    title: {
      tr: 'Yakında: Boğaz’ın Haritacıları (1520–1860)',
      en: 'Upcoming: Cartographers of the Strait (1520–1860)',
    },
    subtitle: {
      tr: 'Portolan deniz haritaları, kıyı gravürleri ve erken dönem mühendislik çizimleri',
      en: 'Portolan nautical charts, coastal engravings, and early maritime engineering drawings',
    },
    curator: { tr: 'Küratör: Dr. Emre Yılmaz', en: 'Curated by Dr. Emre Yılmaz' },
    image: MUSEUM_IMAGES.heroFacade,
    summary: {
      tr: 'Pîrî Reis ekolünden 19. yüzyıl hidrografi haritalarına uzanan 45 el çizimi portolan ve nadir atlas ilk kez bir arada sergilenecek.',
      en: 'Forty-five hand-drawn portolan charts and rare maritime atlases spanning from the Pîrî Reis tradition to 19th-century hydrographic surveys.',
    },
    essay: {
      tr: 'Ön kayıtları açılan bahar sergimiz, Boğaziçi’nin akıntılarını, fenerlerini ve iskelelerini ölçen haritacıların kullandığı pirinç pergel ve pusulalarla birlikte el boyaması harita foliyolarını koruma koşulları altında sunacak.',
      en: 'Opening in spring 2027, this exhibition pairs hand-illuminated nautical folios with the brass dividers, compasses, and surveying logbooks used to chart the Bosphorus currents.',
    },
    highlights: [
      { tr: 'Ön bilet ve basın ön izlemesi yakında', en: 'Advance tickets and press preview opening soon' },
      { tr: 'Etkileşimli yüksek çözünürlüklü harita masası', en: 'Interactive ultra-HD folio table' },
      { tr: 'Sempozyum ve katalog lansmanı dahil', en: 'Includes symposium and catalog launch' },
    ],
  },
];

export interface MuseumEvent {
  id: string;
  date: BilingualText;
  time: string;
  category: BilingualText;
  title: BilingualText;
  speaker: BilingualText;
  location: BilingualText;
  seatsLeft: number;
}

export const UPCOMING_EVENTS: MuseumEvent[] = [
  {
    id: 'evt-curator-walk',
    date: { tr: '21 Kasım 2026', en: '21 Nov 2026' },
    time: '14:00 – 15:30',
    category: { tr: 'Küratör Turu', en: 'Curator Walkthrough' },
    title: {
      tr: 'Mermerin İzinde: Ana Salon A Özel Gezisi',
      en: 'Tracing Marble: Special Tour of Main Hall A',
    },
    speaker: { tr: 'Prof. Dr. Selin Karahan', en: 'Prof. Dr. Selin Karahan' },
    location: { tr: 'Ana Salon A', en: 'Main Hall A' },
    seatsLeft: 14,
  },
  {
    id: 'evt-late-thursday',
    date: { tr: '26 Kasım 2026', en: '26 Nov 2026' },
    time: '19:00 – 20:45',
    category: { tr: 'Perşembe Akşamı', en: 'Late Thursday' },
    title: {
      tr: 'Boğaziçi Avlusunda Oda Müziği ve Sergi Gezisi',
      en: 'Chamber Music in the Atrium & Evening Viewing',
    },
    speaker: { tr: 'İstanbul Yaylı Dörtlüsü', en: 'Istanbul String Quartet' },
    location: { tr: 'Merkez Avlu', en: 'Central Atrium' },
    seatsLeft: 28,
  },
  {
    id: 'evt-conservation-talk',
    date: { tr: '05 Aralık 2026', en: '05 Dec 2026' },
    time: '16:00 – 17:30',
    category: { tr: 'Konferans', en: 'Symposium' },
    title: {
      tr: '16. Yüzyıl İznik Sır Kimyası ve Restorasyon Teknikleri',
      en: '16th-Century Iznik Glaze Chemistry & Conservation',
    },
    speaker: { tr: 'Dr. Leyla Demirci (Baş Konservatör)', en: 'Dr. Leyla Demirci (Chief Conservator)' },
    location: { tr: 'Oditoryum B1', en: 'Auditorium B1' },
    seatsLeft: 32,
  },
];

export interface CollectionArtifact {
  id: string;
  accessionNumber: string;
  title: BilingualText;
  artistOrWorkshop: BilingualText;
  period: 'antiquity' | 'ottoman' | 'contemporary';
  periodLabel: BilingualText;
  mediumKey: 'ceramic' | 'sculpture' | 'manuscript';
  medium: BilingualText;
  dateCreated: BilingualText;
  dimensions: string;
  gallery: BilingualText;
  provenance: BilingualText;
  story: BilingualText;
  image: string;
  audioTrackId: string;
}

export const COLLECTION_ARTIFACTS: CollectionArtifact[] = [
  {
    id: 'art-iznik-ewer',
    accessionNumber: 'ENV. 2021.04.118',
    title: {
      tr: 'Lale ve Karanfil Motifli İznik Küp',
      en: 'Iznik Baluster Jar with Tulip & Carnation Motifs',
    },
    artistOrWorkshop: {
      tr: 'İznik Saray Atölyeleri',
      en: 'Imperial Iznik Kiln Workshops',
    },
    period: 'ottoman',
    periodLabel: { tr: 'Osmanlı · 16. Yüzyıl', en: 'Ottoman · 16th Century' },
    mediumKey: 'ceramic',
    medium: {
      tr: 'Sır altı kobalt, turkuaz ve mercan kırmızısı kuvars seramik',
      en: 'Underglaze cobalt, turquoise & coral-red quartz fritware',
    },
    dateCreated: { tr: 'y. 1575', en: 'c. 1575' },
    dimensions: '38.4 × 27.2 cm',
    gallery: { tr: 'Kalıcı Koleksiyon · Salon 3', en: 'Permanent Collection · Room 3' },
    provenance: {
      tr: 'İstanbul özel koleksiyonundan 2021 yılında müze vakfı aracılığıyla kazandırıldı.',
      en: 'Acquired in 2021 via the Museum Foundation from a private Istanbul archive.',
    },
    story: {
      tr: 'Klasik dönem İznik üretiminin zirvesini temsil eden bu küp, yüksek kuvars oranı sayesinde cam benzeri parlak beyaz zemin üzerinde kabartma dokulu mercan kırmızısı (bolus) pigmentiyle dikkat çeker. Lale ve bahar dalları, dönemin saray nakkaşhanesi üslubunu yansıtır.',
      en: 'Exemplifying the height of classical Iznik production, this jar features raised coral-red bole slip alongside vivid cobalt and turquoise botanical scrolls over a luminous quartz-rich white ground associated with court illuminators.',
    },
    image: MUSEUM_IMAGES.iznikLamp,
    audioTrackId: 'track-iznik',
  },
  {
    id: 'art-hellenistic-philosopher',
    accessionNumber: 'ENV. 2019.02.044',
    title: {
      tr: 'Sakallı Bilge Portre Büstü (Bergama Ekolü)',
      en: 'Portrait Bust of a Bearded Philosopher (Pergamene School)',
    },
    artistOrWorkshop: {
      tr: 'Batı Anadolu Mermer Atölyesi',
      en: 'Western Anatolian Marble Workshop',
    },
    period: 'antiquity',
    periodLabel: { tr: 'Antik Çağ · Helenistik', en: 'Antiquity · Hellenistic' },
    mediumKey: 'sculpture',
    medium: {
      tr: 'Yontulmuş Prokonnesos beyaz mermeri',
      en: 'Carved Proconnesian white marble',
    },
    dateCreated: { tr: 'MÖ 2. Yüzyıl', en: '2nd Century BCE' },
    dimensions: '62.0 × 39.5 × 28.0 cm',
    gallery: { tr: 'Ana Salon A · Kaide 07', en: 'Main Hall A · Plinth 07' },
    provenance: {
      tr: 'Kültür Varlıkları Genel Müdürlüğü protokolü ile bilimsel koruma ve teşhir kapsamında sergilenmektedir.',
      en: 'On long-term scientific conservation and exhibition loan under national heritage protocol.',
    },
    story: {
      tr: 'Derin göz çukurları, geriye doğru taranmış gür bukleler ve omuz üzerindeki khlamys kıvrımları, geç Helenistik dönemin psikolojik derinlik arayışını yansıtır. Yüzeyde yapılan mikroskopik analizlerde antik dönemde sıcak pigment izleri tespit edilmiştir.',
      en: 'Deep-set eyes, expressive brow tension, and deeply undercut locks embody the psychological intensity of late Hellenistic Anatolian portraiture. Micro-spectroscopy revealed faint traces of ancient polychrome earth pigments.',
    },
    image: MUSEUM_IMAGES.marbleBust,
    audioTrackId: 'track-marble',
  },
  {
    id: 'art-astrolabe-folio',
    accessionNumber: 'ENV. 2022.09.019',
    title: {
      tr: 'Pirinç Usturlab ve Tezhip Edilmiş Heyet Risalesi',
      en: 'Engraved Brass Astrolabe & Illuminated Astronomical Treatise',
    },
    artistOrWorkshop: {
      tr: 'Mustafa bin Ali el-Muvakkit Ekolü',
      en: 'School of Mustafa ibn Ali al-Muwaqqit',
    },
    period: 'ottoman',
    periodLabel: { tr: 'Osmanlı · 17. Yüzyıl', en: 'Ottoman · 17th Century' },
    mediumKey: 'manuscript',
    medium: {
      tr: 'Hakkedilmiş pirinç; aharlı kâğıt üzerine altın varak ve lacivert mürekkep',
      en: 'Engraved brass; burnished gold leaf and lapis pigment on sized paper',
    },
    dateCreated: { tr: '1642', en: '1642' },
    dimensions: 'Ø 21.6 cm · Yazma 24.5 × 16.8 cm',
    gallery: { tr: 'Bilim & Yazma Galerisi · Salon 4', en: 'Science & Manuscript Room · Room 4' },
    provenance: {
      tr: 'Galata Muvakkithanesi tarihi envanter belgeleriyle eşleştirilerek 2022’de koleksiyona eklendi.',
      en: 'Cataloged and integrated into the collection in 2022 alongside Galata timekeeper records.',
    },
    story: {
      tr: 'İstanbul enlemi (41° K) için özel olarak kalibre edilmiş değiştirilebilir safihalar içeren bu pirinç usturlab, namaz vakitleri, yıldız yüksekliği ve denizcilik ölçümlerinde kullanılmıştır. Yanındaki tezhipli risale aynı gözlem geleneğini diyagramlarla açıklar.',
      en: 'Calibrated specifically for the latitude of Istanbul (41° N) with interchangeable brass tympans, this planispheric astrolabe guided celestial altitude and timekeeping calculations alongside the paired illuminated treatise.',
    },
    image: MUSEUM_IMAGES.brassAstrolabe,
    audioTrackId: 'track-astrolabe',
  },
  {
    id: 'art-cobalt-monolith',
    accessionNumber: 'ENV. 2025.11.003',
    title: {
      tr: 'Yükselen Dalga: Modüler Kobalt ve Terakota Kule',
      en: 'Ascending Tide: Modular Cobalt & Terracotta Spire',
    },
    artistOrWorkshop: {
      tr: 'Defne Aksoy',
      en: 'Defne Aksoy',
    },
    period: 'contemporary',
    periodLabel: { tr: 'Çağdaş · 2025', en: 'Contemporary · 2025' },
    mediumKey: 'ceramic',
    medium: {
      tr: 'Yüksek dereceli şamotlu kil ve kobalt oksit sır',
      en: 'High-fired grogged stoneware and cobalt oxide glaze',
    },
    dateCreated: { tr: '2025', en: '2025' },
    dimensions: '540.0 × 280.0 × 260.0 cm',
    gallery: { tr: 'Çağdaş Kanat · Kuzey Holü', en: 'Contemporary Wing · North Hall' },
    provenance: {
      tr: 'Boğaziçi Müzesi 2025 Yeni Sipariş Programı kapsamında sanatçı atölyesinden doğrudan edinildi.',
      en: 'Commissioned directly from the artist’s studio under the 2025 Bosphorus Museum Commission.',
    },
    story: {
      tr: 'Boğaz’daki kıyı yapılarının katmanlı tarihinden esinlenen kırk iki ayrı seramik blok, harçsız bir denge sistemiyle bir araya getirildi. Sırsız ham terakota yüzeyler, parlak lacivert sırla kontrast oluşturur.',
      en: 'Inspired by the stratified waterfront architecture of the Bosphorus, forty-two dry-stacked stoneware modules balance raw unglazed terracotta rhythms against deep vitreous cobalt surfaces.',
    },
    image: MUSEUM_IMAGES.contemporaryWing,
    audioTrackId: 'track-cobalt',
  },
  {
    id: 'art-anatolian-stele',
    accessionNumber: 'ENV. 2018.01.012',
    title: {
      tr: 'Fırtına Tanrısı ve Kraliyet Kabartma Ortostatı',
      en: 'Storm Deity & Royal Procession Limestone Orthostat',
    },
    artistOrWorkshop: {
      tr: 'Geç Hitit Kraliyet Atölyesi',
      en: 'Neo-Hittite Royal Workshop',
    },
    period: 'antiquity',
    periodLabel: { tr: 'Antik Çağ · MÖ 9. Yüzyıl', en: 'Antiquity · 9th Century BCE' },
    mediumKey: 'sculpture',
    medium: {
      tr: 'Alçak kabartma yontulmuş Anadolu kalker taşı',
      en: 'Low-relief carved Anatolian limestone',
    },
    dateCreated: { tr: 'y. MÖ 850', en: 'c. 850 BCE' },
    dimensions: '142.0 × 188.0 × 34.0 cm',
    gallery: { tr: 'Ana Salon A · Merkez', en: 'Main Hall A · Center' },
    provenance: {
      tr: 'Anadolu Taş Eserler Koruma Konsorsiyumu iş birliğiyle restore edilerek teşhire açıldı.',
      en: 'Restored and installed in collaboration with the Anatolian Stone Conservation Consortium.',
    },
    story: {
      tr: 'Şehir kapısı tören duvarının bir parçası olan bu anıtsal taş levha, Luvi hiyeroglif yazıtları ve bereket simgeleriyle Geç Hitit döneminin siyasi ve kozmolojik dünyasını doğrudan gözler önüne serer.',
      en: 'Originally flanking a ceremonial city gate, this monumental limestone orthostat preserves Luwian hieroglyphic inscriptions and fertility iconography illuminating Neo-Hittite royal cosmology.',
    },
    image: MUSEUM_IMAGES.anatoliaHall,
    audioTrackId: 'track-stele',
  },
  {
    id: 'art-waterfront-pavilion',
    accessionNumber: 'ENV. 2018.00.001',
    title: {
      tr: 'Karaköy Rıhtım Pavyonu Mimari Maketi ve Arşivi',
      en: 'Karaköy Waterfront Pavilion Architectural Model & Archive',
    },
    artistOrWorkshop: {
      tr: 'Mimar Sinan Demirtaş & Ortakları',
      en: 'Sinan Demirtaş Architects',
    },
    period: 'contemporary',
    periodLabel: { tr: 'Çağdaş · 2018', en: 'Contemporary · 2018' },
    mediumKey: 'sculpture',
    medium: {
      tr: 'Traverten, bronz doğrama ve lamine cam mimari kesit',
      en: 'Travertine, patinated bronze mullions & low-iron architectural glass',
    },
    dateCreated: { tr: '2018', en: '2018' },
    dimensions: '1:50 Ölçekli Arşiv Kesiti',
    gallery: { tr: 'Mimarlık Koridoru · Giriş', en: 'Architecture Corridor · Lobby' },
    provenance: {
      tr: 'Müze kuruluş arşivi demirbaşı.',
      en: 'Founding architectural archive accession.',
    },
    story: {
      tr: '19. yüzyıl gümrük antreposunun taşıyıcı taş dokusunu koruyarak denize doğru 14 metre konsol uzanan bronz galeri kütlesi, müzenin kent ve Boğaz ile kurduğu kamusal diyaloğun simgesidir.',
      en: 'Preserving the historic masonry rhythm of a 19th-century waterfront warehouse, the 14-meter bronze-framed cantilever opens panoramic sightlines across the Bosphorus skyline.',
    },
    image: MUSEUM_IMAGES.heroFacade,
    audioTrackId: 'track-pavilion',
  },
];

export interface VirtualTourScene {
  id: string;
  name: BilingualText;
  wing: BilingualText;
  description: BilingualText;
  image: string;
  hotspots: {
    id: string;
    xPercent: number;
    yPercent: number;
    label: BilingualText;
    detail: BilingualText;
    artifactId?: string;
  }[];
}

export const VIRTUAL_TOUR_SCENES: VirtualTourScene[] = [
  {
    id: 'scene-anatolia',
    name: { tr: '01. Anadolu Taş Eserler Salonu', en: '01. Anatolian Stone Hall' },
    wing: { tr: 'Ana Salon A · Kat 1', en: 'Main Hall A · Floor 1' },
    description: {
      tr: 'Yüksek traverten duvarlar arasında Geç Hitit ve Helenistik dönem kabartmalarının 360° panoramik görünümü.',
      en: 'Panoramic view across Neo-Hittite reliefs and Hellenistic limestone stelae framed by travertine colonnades.',
    },
    image: MUSEUM_IMAGES.anatoliaHall,
    hotspots: [
      {
        id: 'hs-orthostat',
        xPercent: 34,
        yPercent: 52,
        label: { tr: 'Kraliyet Kabartma Ortostatı', en: 'Royal Procession Orthostat' },
        detail: {
          tr: 'MÖ 9. yüzyıl Anadolu kalker taşı kabartması · Parça #ENV. 2018.01.012',
          en: '9th-century BCE Anatolian limestone relief · Acc. #ENV. 2018.01.012',
        },
        artifactId: 'art-anatolian-stele',
      },
      {
        id: 'hs-stele-row',
        xPercent: 56,
        yPercent: 48,
        label: { tr: 'Luvi Hiyeroglifli Stel', en: 'Luwian Hieroglyphic Stele' },
        detail: {
          tr: 'Aslanlı kapı tören hattı buluntusu; Braille dokunsal plakası hemen önünde yer alır.',
          en: 'Ceremonial gate stele; tactile Braille plaque positioned directly in front.',
        },
      },
      {
        id: 'hs-mezzanine',
        xPercent: 76,
        yPercent: 25,
        label: { tr: 'Asma Köprü Bakış Noktası', en: 'Mezzanine Overlook' },
        detail: {
          tr: 'Asansörle erişilebilen 2. kat köprüsü, salona kuşbakışı perspektif sunar.',
          en: 'Elevator-accessible upper bridge offering an elevated perspective over Hall A.',
        },
      },
    ],
  },
  {
    id: 'scene-contemporary',
    name: { tr: '02. Çağdaş Seramik Kanadı', en: '02. Contemporary Ceramic Wing' },
    wing: { tr: 'Kuzey Galeri · Kat 2', en: 'North Gallery · Floor 2' },
    description: {
      tr: 'Tonozlu doğal ışıklık altında sergilenen anıtsal kobalt ve terakota seramik yerleştirmeler.',
      en: 'Monumental cobalt and terracotta ceramic installations beneath the vaulted daylight roof.',
    },
    image: MUSEUM_IMAGES.contemporaryWing,
    hotspots: [
      {
        id: 'hs-spire',
        xPercent: 54,
        yPercent: 55,
        label: { tr: 'Yükselen Dalga Kulesi', en: 'Ascending Tide Spire' },
        detail: {
          tr: 'Defne Aksoy, 2025 · 42 modüler seramik blok · Parça #ENV. 2025.11.003',
          en: 'Defne Aksoy, 2025 · 42 stoneware modules · Acc. #ENV. 2025.11.003',
        },
        artifactId: 'art-cobalt-monolith',
      },
      {
        id: 'hs-skylight',
        xPercent: 45,
        yPercent: 18,
        label: { tr: 'UV Filtreli Gün Işığı Tonozu', en: 'UV-Filtered Daylight Vault' },
        detail: {
          tr: 'Doğal kuzey ışığını homojen biçimde süzen akustik tavan sistemi.',
          en: 'Acoustic daylight ceiling diffusing uniform glare-free northern illumination.',
        },
      },
    ],
  },
  {
    id: 'scene-waterfront',
    name: { tr: '03. Boğaziçi Rıhtım Cephesi & Avlu', en: '03. Waterfront Promenade & Atrium' },
    wing: { tr: 'Zemin Kat & Rıhtım', en: 'Ground Level & Quay' },
    description: {
      tr: 'Tarihi yarımadaya bakan kamusal rıhtım yürüyüş yolu, engelsiz giriş ve konsol seyir salonu.',
      en: 'Public waterfront promenade facing the Historic Peninsula, step-free courtyard, and cantilevered gallery.',
    },
    image: MUSEUM_IMAGES.heroFacade,
    hotspots: [
      {
        id: 'hs-cantilever',
        xPercent: 55,
        yPercent: 28,
        label: { tr: 'Konsol Seyir Galerisi', en: 'Cantilevered Viewing Gallery' },
        detail: {
          tr: '14 metre Boğaz’a uzanan bronz cam galeri · Perşembe günleri 21:00’e kadar açık.',
          en: '14-meter bronze-and-glass cantilever · Open until 21:00 on Thursdays.',
        },
        artifactId: 'art-waterfront-pavilion',
      },
      {
        id: 'hs-promenade',
        xPercent: 32,
        yPercent: 72,
        label: { tr: 'Engelsiz Sahil Girişi', en: 'Step-Free Quay Entrance' },
        detail: {
          tr: 'Karaköy İskelesi’nden düzayak 190 metre yürüyüş mesafesinde.',
          en: '190 meters level walk from Karaköy Ferry Pier with tactile paving.',
        },
      },
    ],
  },
];

export interface AudioGuideTrack {
  id: string;
  number: string;
  durationSec: number;
  title: BilingualText;
  gallery: BilingualText;
  image: string;
  narration: BilingualText;
  audioDescription: BilingualText;
}

export const AUDIO_GUIDE_TRACKS: AudioGuideTrack[] = [
  {
    id: 'track-pavilion',
    number: '01',
    durationSec: 52,
    title: {
      tr: 'Hoş Geldiniz: Mimari ve Rıhtımın Hafızası',
      en: 'Welcome: Architecture & Waterfront Memory',
    },
    gallery: { tr: 'Giriş Avlusu', en: 'Entrance Atrium' },
    image: MUSEUM_IMAGES.heroFacade,
    narration: {
      tr: 'Boğaziçi Medeniyetler ve Çağdaş Sanat Müzesi’ne hoş geldiniz. Şu anda Karaköy rıhtımının tarihi taş dokusu üzerine inşa edilmiş merkez avluda bulunuyorsunuz. Yukarı baktığınızda Boğaz’a doğru 14 metre uzanan bronz cam konsolun Tarihi Yarımada siluetini çerçevelediğini göreceksiniz.',
      en: 'Welcome to the Bosphorus Museum of Civilizations and Contemporary Art. You are standing in the central atrium built along Karaköy’s historic stone quay. Looking upward, the fourteen-meter bronze-and-glass cantilever frames the silhouette of the Historic Peninsula.',
    },
    audioDescription: {
      tr: 'Sesli Betimleme: Önünüzde 9 metre yüksekliğinde açık bej honlu traverten sütunlar sıralanıyor. Zemin düz ve engelsiz olup sol tarafta kabartma yönlendirme şeridi uzanmaktadır.',
      en: 'Audio Description: Directly ahead rise nine-meter honed travertine colonnades. The floor plane is completely level and step-free, with a tactile guidance strip along the left edge.',
    },
  },
  {
    id: 'track-stele',
    number: '02',
    durationSec: 65,
    title: {
      tr: 'Anadolu Taş Kabartmaları ve Luvi Yazıtları',
      en: 'Anatolian Stone Reliefs & Luwian Inscriptions',
    },
    gallery: { tr: 'Ana Salon A', en: 'Main Hall A' },
    image: MUSEUM_IMAGES.anatoliaHall,
    narration: {
      tr: 'Ana Salon A’nın merkezindeki kalker taşı ortostat, milattan önce 9. yüzyılda bir Geç Hitit şehir kapısını koruyordu. Figürlerin sol elindeki başak demetleri bereketi, sağdaki hiyeroglifler ise kenti kuran hükümdarın adını kaydeder.',
      en: 'At the center of Main Hall A, this ninth-century BCE limestone orthostat once guarded a Neo-Hittite ceremonial gate. The wheat sheaves signify abundance while the Luwian hieroglyphs record the founding ruler.',
    },
    audioDescription: {
      tr: 'Sesli Betimleme: Yaklaşık 188 santimetre genişliğindeki dikdörtgen taş bloğun önünde üç profilden kabartma figür ve orta kısımda kare çerçeveli hiyeroglif işaretler seçilmektedir.',
      en: 'Audio Description: A rectangular limestone block measuring 188 centimeters wide depicts three figures carved in sharp profile alongside neatly gridded hieroglyphic signs.',
    },
  },
  {
    id: 'track-marble',
    number: '03',
    durationSec: 58,
    title: {
      tr: 'Bergama Ekolü Sakallı Bilge Portresi',
      en: 'Pergamene Bearded Philosopher Portrait',
    },
    gallery: { tr: 'Ana Salon A · Kaide 07', en: 'Main Hall A · Plinth 07' },
    image: MUSEUM_IMAGES.marbleBust,
    narration: {
      tr: 'Prokonnesos beyaz mermerinden yontulan bu büst, Helenistik dönemin yalnızca idealize edilmiş güzelliği değil, düşünen insanın içsel gerilimini de taşa aktarma becerisini gösterir. Kaşların arasındaki hafif çatıklık ve derin sakal kıvrımları dramatik ışık oyunları yaratır.',
      en: 'Carved from white Proconnesian marble, this bust reveals the Hellenistic mastery of psychological realism. The furrowed brow and deeply drilled curls of the beard catch side lighting to convey quiet contemplation.',
    },
    audioDescription: {
      tr: 'Sesli Betimleme: Koyu bazalt kaide üzerinde omuz hizasından itibaren yontulmuş beyaz mermer büst, hafifçe sola dönük bakışa ve sol omzunda dökümlü bir kumaş kıvrımına sahiptir.',
      en: 'Audio Description: Resting on a matte dark basalt plinth, the white marble bust turns slightly to the left, draped with sculpted cloak folds over the left shoulder.',
    },
  },
  {
    id: 'track-iznik',
    number: '04',
    durationSec: 54,
    title: {
      tr: 'İznik Sır Altı Tekniği ve Mercan Kırmızısı',
      en: 'Iznik Underglaze Technique & Coral Red',
    },
    gallery: { tr: 'Kalıcı Koleksiyon · Salon 3', en: 'Permanent Collection · Room 3' },
    image: MUSEUM_IMAGES.iznikLamp,
    narration: {
      tr: '1575 yılına tarihlenen bu İznik küpü, sıradan kil yerine öğütülmüş kuvars taşından üretilmiştir. Bu sayede yüzeydeki lale, karanfil ve hançer yaprakları neredeyse porselen parlaklığında ışıldar. Kabarık kırmızı renk ise yalnızca bu dönemde elde edilebilen nadir demir oksitli topraktan gelir.',
      en: 'Dated to around 1575, this Iznik jar was formed from ground quartz stone frit rather than ordinary clay, allowing tulips, carnations, and saz leaves to glow beneath a crystal-clear glaze.',
    },
    audioDescription: {
      tr: 'Sesli Betimleme: Geniş gövdeli, dar boyunlu seramik küpün krem beyazı yüzeyi simetrik lacivert dalgalar, turkuaz yapraklar ve kabarık kırmızı lale tomurcuklarıyla tamamen bezenmiştir.',
      en: 'Audio Description: A rounded cream-white ceramic vessel with a flared rim is densely patterned in symmetrical cobalt blue vines, turquoise foliage, and raised coral-red tulips.',
    },
  },
  {
    id: 'track-astrolabe',
    number: '05',
    durationSec: 60,
    title: {
      tr: 'Gökyüzünün Pirinç Haritası: 1642 Usturlabı',
      en: 'Brass Map of the Heavens: The 1642 Astrolabe',
    },
    gallery: { tr: 'Bilim & Yazma Galerisi', en: 'Science & Manuscript Room' },
    image: MUSEUM_IMAGES.brassAstrolabe,
    narration: {
      tr: 'Vitrinin solunda gördüğünüz pirinç usturlab, İstanbul’un 41 derece kuzey enlemi için hassas biçimde kazınmıştır. Ziyaretçi, üstteki örümcek ağı biçimli ankabut plakasını çevirerek herhangi bir gecedeki parlak yıldızların ufuktan yüksekliğini hesaplayabilirdi.',
      en: 'On the left side of the vitrine, this engraved brass astrolabe was calibrated specifically for Istanbul at 41 degrees north latitude, allowing astronomers to measure star altitudes and seasonal hours.',
    },
    audioDescription: {
      tr: 'Sesli Betimleme: Cam vitrin içinde sol tarafta dairesel oyma halkalı altın renkli pirinç usturlab, sağ tarafta ise lacivert ve altın yaldızlı açık bir el yazması kitap durmaktadır.',
      en: 'Audio Description: Inside a glass vitrine, a circular openwork brass astrolabe stands beside an open two-page manuscript illuminated in gold leaf and deep lapis blue.',
    },
  },
];

export interface EducationProgram {
  id: 'school' | 'kids' | 'adult';
  title: BilingualText;
  subtitle: BilingualText;
  schedule: BilingualText;
  capacity: BilingualText;
  fee: BilingualText;
  options: { id: string; label: BilingualText }[];
}

export const EDUCATION_PROGRAMS: EducationProgram[] = [
  {
    id: 'school',
    title: { tr: 'Okul Grupları & Öğrenci Turları', en: 'School Groups & Guided Visits' },
    subtitle: {
      tr: 'İlkokul, ortaokul ve lise müfredatına uyumlu uzman rehberli müze eğitimi.',
      en: 'Curriculum-aligned guided gallery explorations for primary through high school groups.',
    },
    schedule: { tr: 'Salı – Cuma · 10:00 ve 13:30 seansları', en: 'Tue – Fri · 10:00 and 13:30 sessions' },
    capacity: { tr: 'Grup başı en fazla 30 öğrenci + 2 öğretmen', en: 'Up to 30 students + 2 teachers per group' },
    fee: { tr: 'Devlet okullarına ücretsiz · Özel okullar kişi başı ₺95', en: 'Free for public schools · ₺95/student private' },
    options: [
      { id: 'anatolia-story', label: { tr: 'Anadolu Medeniyetleri ve Taşın Dili (4–8. Sınıf)', en: 'Anatolian Civilizations & Stone (Grades 4–8)' } },
      { id: 'iznik-geometry', label: { tr: 'İznik Çinilerinde Geometri ve Simetri (5–11. Sınıf)', en: 'Geometry & Symmetry in Iznik Tiles (Grades 5–11)' } },
      { id: 'bosphorus-modern', label: { tr: 'Çağdaş Heykel ve Mekân Okumaları (Lise)', en: 'Contemporary Sculpture & Space (High School)' } },
    ],
  },
  {
    id: 'kids',
    title: { tr: 'Hafta Sonu Çocuk Atölyeleri', en: 'Weekend Children’s Workshops' },
    subtitle: {
      tr: 'Müze eğitmenleri eşliğinde uygulamalı kil, baskı ve hikâye anlatımı atölyeleri.',
      en: 'Hands-on clay, coin-embossing, and storytelling studio sessions led by museum educators.',
    },
    schedule: { tr: 'Cumartesi – Pazar · 11:00 ve 14:30', en: 'Sat – Sun · 11:00 and 14:30' },
    capacity: { tr: 'Atölye başı 14 çocuk · Tüm malzemeler dahil', en: '14 children max · All studio materials included' },
    fee: { tr: '₺240 / Çocuk (Ebeveyn müze girişi %50 indirimli)', en: '₺240 / Child (50% guardian admission)' },
    options: [
      { id: 'clay-tiles', label: { tr: '6–9 Yaş: Kil ve Çini Desen Atölyesi', en: 'Ages 6–9: Clay & Botanical Tile Studio' } },
      { id: 'coin-print', label: { tr: '8–12 Yaş: Antik Sikke ve Mühür Baskı', en: 'Ages 8–12: Ancient Coin & Seal Printing' } },
      { id: 'mini-architect', label: { tr: '10–13 Yaş: Boğaziçi Kıyı Maketi Tasarımı', en: 'Ages 10–13: Waterfront Pavilion Model Making' } },
    ],
  },
  {
    id: 'adult',
    title: { tr: 'Yetişkin Seminerleri & Akademi', en: 'Adult Seminars & Academy' },
    subtitle: {
      tr: 'Sanat tarihi, koruma bilimi ve koleksiyonculuk üzerine akşam ve hafta sonu seminerleri.',
      en: 'Evening and weekend seminars in art history, conservation science, and archival curation.',
    },
    schedule: { tr: 'Perşembe 18:30 & Cumartesi 15:00', en: 'Thursdays 18:30 & Saturdays 15:00' },
    capacity: { tr: '45 kişi · Oditoryum B1', en: '45 seats · Auditorium B1' },
    fee: { tr: '₺300 (Müze Dostları için ücretsiz)', en: '₺300 (Complimentary for Museum Patrons)' },
    options: [
      { id: 'conservation-science', label: { tr: 'Taş ve Seramik Eserlerde Restorasyon Etiği', en: 'Conservation Ethics in Stone & Ceramics' } },
      { id: 'ottoman-science', label: { tr: 'Osmanlı Astronomi Aletleri ve Muvakkithaneler', en: 'Ottoman Astronomical Instruments & Timekeeping' } },
      { id: 'curatorial-practice', label: { tr: 'Çağdaş Sergi Küratörlüğü ve Işık Tasarımı', en: 'Contemporary Curation & Gallery Lighting' } },
    ],
  },
];

export interface PressRelease {
  id: string;
  date: BilingualText;
  code: string;
  title: BilingualText;
  summary: BilingualText;
  body: BilingualText;
}

export const PRESS_RELEASES: PressRelease[] = [
  {
    id: 'pr-2026-10',
    date: { tr: '14 Ekim 2026', en: '14 October 2026' },
    code: 'BM-BASIN-2026/14',
    title: {
      tr: 'Sonbahar Sezonu: “Işığın Taşı: Anadolu’da Mermer ve Hikâye” Açılıyor',
      en: 'Autumn Season Opening: “Stone of Light: Marble & Narrative in Anatolia”',
    },
    summary: {
      tr: 'Boğaziçi Müzesi, 64 nadide Anadolu kabartmasını yeni erişilebilir dokunsal istasyonlarla buluşturuyor.',
      en: 'Bosphorus Museum unveils 64 rare Anatolian reliefs paired with tactile conservation stations.',
    },
    body: {
      tr: 'Boğaziçi Medeniyetler ve Çağdaş Sanat Müzesi, 2026–2027 sonbahar/kış programını Prof. Dr. Selin Karahan küratörlüğünde hazırlanan “Işığın Taşı” sergisiyle açıyor. Sergi, tüm ziyaretçiler için Türkçe ve İngilizce sesli betimleme ve dokunsal 3B kopya istasyonlarıyla birlikte 28 Mart 2027’ye kadar Ana Salon A’da ziyaret edilebilir.',
      en: 'The Bosphorus Museum opens its 2026–2027 autumn/winter season with “Stone of Light,” curated by Prof. Dr. Selin Karahan. Featuring 64 Anatolian stone works alongside tactile 3D study stations and bilingual audio descriptions, the exhibition remains on view in Main Hall A through 28 March 2027.',
    },
  },
  {
    id: 'pr-2026-09',
    date: { tr: '22 Eylül 2026', en: '22 September 2026' },
    code: 'BM-BASIN-2026/09',
    title: {
      tr: 'Müze Erişilebilirlik Standartları ve Salı Duyusal Saat Programı Genişletildi',
      en: 'Museum Expands Accessibility Standards & Tuesday Sensory-Friendly Hours',
    },
    summary: {
      tr: 'Türk İşaret Dili rehberleri ve ücretsiz tekerlekli sandalye filosu tüm galeri katlarında devreye alındı.',
      en: 'Turkish Sign Language video guides and expanded complimentary wheelchair fleet launched across all floors.',
    },
    body: {
      tr: 'Kültür ve sanatın her birey için engelsiz erişilebilir olması ilkesiyle çalışan müzemiz, yeni dönemde her Salı 10:00–12:00 arasında ses ve ışık düzeylerinin azaltıldığı Duyusal Hassasiyet Saatlerini başlatmıştır. Görme engelli ziyaretçiler için 12 noktada Braille kabartmalı zemin haritaları yerleştirilmiştir.',
      en: 'Committed to barrier-free cultural access, the museum now hosts Tuesday Sensory-Friendly Hours (10:00–12:00) with reduced ambient audio and calibrated lighting, alongside twelve new tactile Braille gallery maps.',
    },
  },
];

export interface ShopProduct {
  id: string;
  category: 'publication' | 'ceramic' | 'print';
  categoryLabel: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  price: number;
  image: string;
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'shop-catalog-stone',
    category: 'publication',
    categoryLabel: { tr: 'Sergi Kataloğu', en: 'Exhibition Monograph' },
    title: {
      tr: 'Işığın Taşı — Ciltli Sergi Kataloğu (TR / EN)',
      en: 'Stone of Light — Hardcover Exhibition Catalog (TR / EN)',
    },
    subtitle: {
      tr: '312 sayfa · İki dilli edisyon, archival bez cilt',
      en: '312 pages · Bilingual linen-bound archival edition',
    },
    price: 780,
    image: MUSEUM_IMAGES.anatoliaHall,
  },
  {
    id: 'shop-iznik-plate',
    category: 'ceramic',
    categoryLabel: { tr: 'El Yapımı Edisyon', en: 'Artisan Edition' },
    title: {
      tr: 'İznik Kuvars Lale Seramik Obje (Sınırlı Üretim)',
      en: 'Iznik Quartz Tulip Ceramic Vessel (Numbered Edition)',
    },
    subtitle: {
      tr: 'Müze konservasyon atölyesi sertifikalı · Numaralı 250 adet',
      en: 'Certified by museum conservation studio · Edition of 250',
    },
    price: 2450,
    image: MUSEUM_IMAGES.iznikLamp,
  },
  {
    id: 'shop-astrolabe-print',
    category: 'print',
    categoryLabel: { tr: 'Arşiv Baskı', en: 'Archival Print' },
    title: {
      tr: '1642 Usturlab Arşiv Giclée Baskısı (50×70 cm)',
      en: '1642 Astrolabe Archival Giclée Print (50×70 cm)',
    },
    subtitle: {
      tr: '310 gr asitsiz pamuk kâğıt · Müze soğuk damgalı',
      en: '310 gsm acid-free cotton rag · Blind-embossed seal',
    },
    price: 640,
    image: MUSEUM_IMAGES.brassAstrolabe,
  },
  {
    id: 'shop-cobalt-scarf',
    category: 'ceramic',
    categoryLabel: { tr: 'Tasarım Objesi', en: 'Design Object' },
    title: {
      tr: 'Kobalt & Terakota Sergi Defteri ve Pirinç Ayraç Seti',
      en: 'Cobalt & Terracotta Linen Notebook & Brass Bookmark Set',
    },
    subtitle: {
      tr: 'İplik dikişli 192 sayfa + hakkedilmiş pirinç kitap ayracı',
      en: 'Thread-sewn 192 pages + etched brass bookmark',
    },
    price: 490,
    image: MUSEUM_IMAGES.contemporaryWing,
  },
];

export interface MembershipTier {
  id: string;
  name: BilingualText;
  annualPrice: number;
  benefits: BilingualText[];
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'patron-young',
    name: { tr: 'Genç Sanatsever (18–26 Yaş)', en: 'Young Patron (Ages 18–26)' },
    annualPrice: 950,
    benefits: [
      { tr: 'Yıl boyu tüm sergilere sınırsız ve sırasız giriş', en: 'Unlimited priority entry to all exhibitions year-round' },
      { tr: 'Yetişkin seminerlerinde %50 indirim', en: '50% discount on adult academy seminars' },
      { tr: 'Müze Mağazası ve Kafe’de %10 indirim', en: '10% discount at Museum Shop & Terrace Café' },
    ],
  },
  {
    id: 'patron-friend',
    name: { tr: 'Boğaziçi Dostu (Bireysel)', en: 'Bosphorus Friend (Individual)' },
    annualPrice: 2400,
    benefits: [
      { tr: 'Sınırsız giriş + her ziyarette 1 misafir bileti', en: 'Unlimited admission + 1 complimentary guest pass per visit' },
      { tr: 'Sergi ön izlemeleri ve küratör buluşmalarına davetiye', en: 'Invitations to exhibition previews and curator talks' },
      { tr: 'Yetişkin seminerlerine ücretsiz katılım + %15 mağaza indirimi', en: 'Complimentary seminar seats + 15% shop discount' },
    ],
  },
  {
    id: 'patron-collector',
    name: { tr: 'Kurumsal & Koleksiyoner Destekçi', en: 'Collector & Corporate Circle' },
    annualPrice: 9500,
    benefits: [
      { tr: 'Yıl boyu VIP erişim + 4 misafir kartı', en: 'Year-round VIP access + 4 transferable guest cards' },
      { tr: 'Konservasyon laboratuvarı özel çalışma ziyareti', en: 'Private behind-the-scenes conservation lab visit' },
      { tr: 'Yıllık rapor ve sergi kataloglarında teşekkür künyesi', en: 'Recognition in annual institutional report & catalogs' },
    ],
  },
];

export const UI_COPY = {
  tr: {
    brandName: 'Boğaziçi Müzesi',
    brandFull: 'Boğaziçi Medeniyetler ve Çağdaş Sanat Müzesi',
    navVisit: 'Ziyaret',
    navExhibitions: 'Sergiler',
    navCollection: 'Koleksiyon',
    navEducation: 'Eğitim',
    navCorporate: 'Kurumsal',
    ctaBuyTicket: 'Bilet Al',
    utilityOpenToday: 'Bugün Açık: 10:00 – 19:00',
    utilityThursday: 'Perşembe 21:00’e kadar',
    utilityAdmission: 'Tam ₺350 · İndirimli ₺175',
    utilityLocation: 'Karaköy Rıhtım, İstanbul',
    utilityAccessible: 'Tam Erişilebilir',
    bagLabel: 'Sepet',
    heroKicker: 'Resmi Müze Portalı · Karaköy Rıhtım, İstanbul',
    heroTitle: 'Üç bin yıllık taş, sır ve çağdaş sanat Boğaz kıyısında buluşuyor.',
    heroLead:
      'Anadolu’nun arkeolojik mirasını ve çağdaş sanat üretimini aynı çatı altında sunan Boğaziçi Müzesi; çevrimiçi biletleme, aranabilir dijital arşiv, 360° sanal tur ve çok dilli sesli rehberiyle her ziyaretçiye açıktır.',
    heroPrimaryBtn: 'Online Bilet Satın Al',
    heroSecondaryBtn: '360° Sanal Tura Başla',
    heroQuickHoursTitle: 'Ziyaret Saatleri',
    heroQuickHoursVal: 'Salı – Pazar · 10:00 – 19:00',
    heroQuickHoursSub: 'Perşembe 21:00’e kadar · Pazartesi Kapalı',
    heroQuickTicketTitle: 'Giriş Ücretleri',
    heroQuickTicketVal: 'Tam ₺350 · İndirimli ₺175',
    heroQuickTicketSub: '12 yaş altı ve engelli ziyaretçiler ücretsiz',
    heroQuickTransitTitle: 'Ulaşım & İskele',
    heroQuickTransitVal: 'Karaköy İskelesi 2 dk · T1 3 dk',
    heroQuickTransitSub: 'Rıhtım Cad. No: 42 · Otopark İndirimli',
    heroQuickAccessTitle: 'Erişilebilirlik',
    heroQuickAccessVal: 'Basamaksız Giriş & Sesli Betimleme',
    heroQuickAccessSub: 'Ücretsiz tekerlekli sandalye & Braille rehber',
  },
  en: {
    brandName: 'Bosphorus Museum',
    brandFull: 'Bosphorus Museum of Civilizations & Contemporary Art',
    navVisit: 'Visit',
    navExhibitions: 'Exhibitions',
    navCollection: 'Collection',
    navEducation: 'Education',
    navCorporate: 'About',
    ctaBuyTicket: 'Get Tickets',
    utilityOpenToday: 'Open Today: 10:00 – 19:00',
    utilityThursday: 'Thursdays until 21:00',
    utilityAdmission: 'Adult ₺350 · Reduced ₺175',
    utilityLocation: 'Karaköy Quay, Istanbul',
    utilityAccessible: 'Fully Accessible',
    bagLabel: 'Bag',
    heroKicker: 'Official Museum Portal · Karaköy Quay, Istanbul',
    heroTitle: 'Three millennia of stone, glaze, and contemporary art on the Bosphorus.',
    heroLead:
      'Uniting Anatolian archaeological heritage with contemporary sculptural practice, the Bosphorus Museum welcomes visitors with timed online ticketing, a searchable digital collection, 360° panoramic tours, and bilingual audio guides.',
    heroPrimaryBtn: 'Buy Online Tickets',
    heroSecondaryBtn: 'Launch 360° Virtual Tour',
    heroQuickHoursTitle: 'Opening Hours',
    heroQuickHoursVal: 'Tue – Sun · 10:00 – 19:00',
    heroQuickHoursSub: 'Thursday until 21:00 · Closed Mondays',
    heroQuickTicketTitle: 'Admission Fees',
    heroQuickTicketVal: 'Adult ₺350 · Reduced ₺175',
    heroQuickTicketSub: 'Free for under 12 & visitors with disabilities',
    heroQuickTransitTitle: 'Transit & Pier',
    heroQuickTransitVal: 'Karaköy Pier 2 min · T1 Tram 3 min',
    heroQuickTransitSub: 'Rıhtım St. No: 42 · Discounted Garage',
    heroQuickAccessTitle: 'Accessibility',
    heroQuickAccessVal: 'Step-Free Access & Audio Description',
    heroQuickAccessSub: 'Free wheelchairs & tactile Braille guides',
  },
} as const;
