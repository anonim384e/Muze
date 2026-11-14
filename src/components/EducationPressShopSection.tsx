import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  Download,
  FileText,
  GraduationCap,
  HeartHandshake,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  EDUCATION_PROGRAMS,
  Language,
  MEMBERSHIP_TIERS,
  MUSEUM_IMAGES,
  PRESS_RELEASES,
  PressRelease,
  SHOP_PRODUCTS,
  ShopProduct,
} from '../data/museumData';
import { MuseumImage } from './MuseumImage';

interface EducationPressShopSectionProps {
  lang: Language;
  onAddToCart: (product: ShopProduct) => void;
}

export const EducationPressShopSection: React.FC<EducationPressShopSectionProps> = ({
  lang,
  onAddToCart,
}) => {
  // Education Form State
  const [eduTab, setEduTab] = useState<'school' | 'kids' | 'adult'>('school');
  const activeProgram =
    EDUCATION_PROGRAMS.find((p) => p.id === eduTab) || EDUCATION_PROGRAMS[0];
  const [selectedOption, setSelectedOption] = useState(activeProgram.options[0].id);
  const [eduName, setEduName] = useState('');
  const [eduOrgOrAge, setEduOrgOrAge] = useState('');
  const [eduDate, setEduDate] = useState('2026-11-24');
  const [eduCount, setEduCount] = useState('24');
  const [eduEmail, setEduEmail] = useState('');
  const [eduConfirmation, setEduConfirmation] = useState<string | null>(null);

  const handleEduTabChange = (tab: 'school' | 'kids' | 'adult') => {
    setEduTab(tab);
    const prog = EDUCATION_PROGRAMS.find((p) => p.id === tab);
    if (prog) setSelectedOption(prog.options[0].id);
    setEduConfirmation(null);
  };

  const handleEduSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `BM-EDU-${Math.floor(100000 + Math.random() * 899999)}`;
    setEduConfirmation(code);
  };

  // Press Release Modal State
  const [activeRelease, setActiveRelease] = useState<PressRelease | null>(null);

  // Shop Filter State
  const [shopCategory, setShopCategory] = useState<'all' | 'publication' | 'ceramic' | 'print'>(
    'all'
  );
  const filteredProducts =
    shopCategory === 'all'
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.category === shopCategory);

  // Support / Membership / Donation State
  const [selectedTierId, setSelectedTierId] = useState(MEMBERSHIP_TIERS[1].id);
  const [donationAmount, setDonationAmount] = useState<number>(500);
  const [supportName, setSupportName] = useState('');
  const [supportEmail, setSupportEmail] = useState('');
  const [supportSubmitted, setSupportSubmitted] = useState<string | null>(null);

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportName.trim() || !supportEmail.trim()) return;
    setSupportSubmitted(`BM-SUP-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  const pressAssets = [
    {
      id: 'press-facade',
      title: {
        tr: 'Boğaziçi Müzesi Dış Cephe ve Rıhtım (4K JPG)',
        en: 'Bosphorus Museum Exterior & Quay (4K JPG)',
      },
      credit: 'Fotoğraf: Boğaziçi Müzesi Arşivi',
      src: MUSEUM_IMAGES.heroFacade,
      filename: 'bogazici-muzesi-dis-cephe.jpg',
    },
    {
      id: 'press-anatolia',
      title: {
        tr: 'Ana Salon A — Işığın Taşı Sergi Görünümü (JPG)',
        en: 'Main Hall A — Stone of Light Exhibition View (JPG)',
      },
      credit: 'Fotoğraf: Boğaziçi Müzesi Arşivi',
      src: MUSEUM_IMAGES.anatoliaHall,
      filename: 'isigin-tasi-sergi-salonu.jpg',
    },
    {
      id: 'press-iznik',
      title: {
        tr: 'İznik Lale Motifli Küp — ENV. 2021.04.118 (JPG)',
        en: 'Iznik Tulip Baluster Jar — Acc. 2021.04.118 (JPG)',
      },
      credit: 'Konservasyon Stüdyo Çekimi',
      src: MUSEUM_IMAGES.iznikLamp,
      filename: 'iznik-kup-env-2021-04-118.jpg',
    },
  ];

  return (
    <>
      {/* 05. Education & Workshops */}
      <section id="egitim" className="py-16 lg:py-24 border-b border-[#E2DDD3] bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-[#8B3A1E] mb-2">
                {lang === 'tr'
                  ? '05. Eğitim ve Atölye Programları'
                  : '05. Education & Workshop Programs'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance">
                {lang === 'tr'
                  ? 'Okul Grupları Randevu, Çocuk Atölyeleri ve Yetişkin Seminerleri'
                  : 'School Group Visits, Youth Studios & Adult Academy'}
              </h2>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-[#D6CEBE]">
              {(
                [
                  { id: 'school', label: lang === 'tr' ? 'Okul Grupları' : 'School Groups' },
                  { id: 'kids', label: lang === 'tr' ? 'Çocuk Atölyeleri' : 'Kids Workshops' },
                  { id: 'adult', label: lang === 'tr' ? 'Yetişkin Seminerleri' : 'Adult Seminars' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleEduTabChange(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    eduTab === tab.id
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-[#E2DDD3] p-6 sm:p-8 lg:p-10">
            {/* Program Details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 text-[#8B3A1E] mb-3">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    {activeProgram.title[lang]}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mb-3">
                  {activeProgram.title[lang]}
                </h3>
                <p className="text-sm text-[#44403C] leading-relaxed mb-6">
                  {activeProgram.subtitle[lang]}
                </p>

                <dl className="divide-y divide-[#E2DDD3] border-t border-b border-[#E2DDD3] text-xs">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="font-mono uppercase text-[#78716C]">
                      {lang === 'tr' ? 'Takvim' : 'Schedule'}
                    </dt>
                    <dd className="text-right font-medium text-[#1C1917]">
                      {activeProgram.schedule[lang]}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="font-mono uppercase text-[#78716C]">
                      {lang === 'tr' ? 'Kontenjan' : 'Capacity'}
                    </dt>
                    <dd className="text-right font-medium text-[#1C1917]">
                      {activeProgram.capacity[lang]}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="font-mono uppercase text-[#78716C]">
                      {lang === 'tr' ? 'Katılım Ücreti' : 'Fee'}
                    </dt>
                    <dd className="text-right font-medium text-[#8B3A1E]">
                      {activeProgram.fee[lang]}
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="text-xs text-[#57534E] leading-relaxed">
                {lang === 'tr'
                  ? 'Eğitim programlarımızda tüm malzemeler müze tarafından sağlanır; özel gereksinimli öğrenciler için ek eğitmen desteği sunulur.'
                  : 'All studio materials are provided by the museum; dedicated learning support is available for students with special needs.'}
              </p>
            </div>

            {/* Application Form */}
            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[#E2DDD3] pt-6 lg:pt-0 lg:pl-8">
              {eduConfirmation ? (
                <div className="bg-[#F2EFE9] border border-[#D6CEBE] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2 text-[#14532D] font-semibold text-sm">
                    <Check className="w-5 h-5" aria-hidden="true" />
                    <span>
                      {lang === 'tr'
                        ? 'Başvurunuz Başarıyla Alındı'
                        : 'Application Successfully Registered'}
                    </span>
                  </div>
                  <p className="font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
                    {eduConfirmation}
                  </p>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    {lang === 'tr'
                      ? `${eduName} adına yaptığınız ${activeProgram.title.tr} başvurusu eğitim koordinatörlüğümüze iletildi. Onay dosyası ${eduEmail} adresine gönderilecektir.`
                      : `Your request for ${activeProgram.title.en} under ${eduName} has been logged. Confirmation details will arrive at ${eduEmail}.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setEduConfirmation(null)}
                    className="px-4 py-2 text-xs font-medium bg-[#1C1917] text-white hover:bg-[#8B3A1E] cursor-pointer"
                  >
                    {lang === 'tr' ? 'Yeni Başvuru Oluştur' : 'Submit Another Request'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEduSubmit} className="space-y-4">
                  <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                    {eduTab === 'school'
                      ? lang === 'tr'
                        ? 'Okul Grubu Randevu Formu'
                        : 'School Group Booking Form'
                      : eduTab === 'kids'
                      ? lang === 'tr'
                        ? 'Çocuk Atölyesi Başvuru Ekranı'
                        : 'Children’s Workshop Application'
                      : lang === 'tr'
                      ? 'Yetişkin Seminer Kayıt Formu'
                      : 'Adult Seminar Registration'}
                  </h4>

                  <div>
                    <label className="block text-xs font-medium text-[#1C1917] mb-1">
                      {lang === 'tr' ? 'Program / Atölye Seçimi' : 'Select Program / Topic'}
                    </label>
                    <select
                      value={selectedOption}
                      onChange={(e) => setSelectedOption(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-[#FBF9F5] border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                    >
                      {activeProgram.options.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1C1917] mb-1">
                        {eduTab === 'school'
                          ? lang === 'tr'
                            ? 'Sorumlu Öğretmen Adı Soyadı'
                            : 'Lead Educator Name'
                          : eduTab === 'kids'
                          ? lang === 'tr'
                            ? 'Veli & Çocuk Adı Soyadı'
                            : 'Guardian & Child Name'
                          : lang === 'tr'
                          ? 'Katılımcı Adı Soyadı'
                          : 'Participant Full Name'}
                      </label>
                      <input
                        type="text"
                        required
                        value={eduName}
                        onChange={(e) => setEduName(e.target.value)}
                        placeholder={lang === 'tr' ? 'Ad Soyad' : 'Full Name'}
                        className="w-full px-3 py-2.5 text-sm bg-white border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1C1917] mb-1">
                        {eduTab === 'school'
                          ? lang === 'tr'
                            ? 'Okul Adı ve Sınıf Düzeyi'
                            : 'School Name & Grade'
                          : eduTab === 'kids'
                          ? lang === 'tr'
                            ? 'Çocuğun Yaşı'
                            : 'Child Age'
                          : lang === 'tr'
                          ? 'Kurum / İlgi Alanı (Opsiyonel)'
                          : 'Affiliation / Focus (Optional)'}
                      </label>
                      <input
                        type="text"
                        required={eduTab !== 'adult'}
                        value={eduOrgOrAge}
                        onChange={(e) => setEduOrgOrAge(e.target.value)}
                        placeholder={
                          eduTab === 'school'
                            ? lang === 'tr'
                              ? 'Örn. Kabataş Lisesi · 10. Sınıf'
                              : 'e.g. Karaköy High School · Grade 10'
                            : eduTab === 'kids'
                            ? '9'
                            : lang === 'tr'
                            ? 'Sanat Tarihi'
                            : 'Art History'
                        }
                        className="w-full px-3 py-2.5 text-sm bg-white border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1C1917] mb-1">
                        {lang === 'tr' ? 'Tercih Edilen Tarih' : 'Preferred Date'}
                      </label>
                      <input
                        type="date"
                        required
                        value={eduDate}
                        onChange={(e) => setEduDate(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-white border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1C1917] mb-1">
                        {eduTab === 'school'
                          ? lang === 'tr'
                            ? 'Öğrenci Sayısı'
                            : 'Student Count'
                          : lang === 'tr'
                          ? 'Katılımcı Sayısı'
                          : 'Seat Count'}
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={eduTab === 'school' ? 30 : 10}
                        required
                        value={eduCount}
                        onChange={(e) => setEduCount(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-white border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E] tabular-nums"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1C1917] mb-1">
                        {lang === 'tr' ? 'İletişim E-postası' : 'Contact Email'}
                      </label>
                      <input
                        type="email"
                        required
                        value={eduEmail}
                        onChange={(e) => setEduEmail(e.target.value)}
                        placeholder="eposta@kurum.edu.tr"
                        className="w-full px-3 py-2.5 text-sm bg-white border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-[#1C1917] hover:bg-[#8B3A1E] transition-colors cursor-pointer"
                    >
                      {lang === 'tr' ? 'Başvuruyu Gönder' : 'Submit Application'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 06. Corporate, Mission & Press */}
      <section id="kurumsal" className="py-16 lg:py-24 border-b border-[#E2DDD3] bg-[#F2EFE9]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8B3A1E] mb-2">
              {lang === 'tr' ? '06. Kurumsal ve Basın Odası' : '06. Institutional & Press Room'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance">
              {lang === 'tr'
                ? 'Müze Tarihçesi, Misyonu, Basın Bültenleri ve Yüksek Çözünürlüklü Arşiv'
                : 'History, Institutional Mission, Press Releases & Media Kit'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            {/* History & Mission */}
            <div className="lg:col-span-6 bg-white border border-[#E2DDD3] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 text-[#8B3A1E]">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  {lang === 'tr' ? 'Tarihçe ve Misyon' : 'History & Mission'}
                </h3>
              </div>

              <p className="editorial-drop-cap text-sm sm:text-base leading-relaxed text-[#292524]">
                {lang === 'tr'
                  ? '2018 yılında Karaköy rıhtımındaki 19. yüzyıl tarihî taş antrepolarının çağdaş bir koruma ve sergileme yapısına dönüştürülmesiyle kurulan Boğaziçi Müzesi; Anadolu arkeolojisi, İznik seramik mirası ve çağdaş sanat üretimi arasında eleştirel bir köprü kurmayı amaçlar.'
                  : 'Founded in 2018 through the adaptive transformation of 19th-century stone maritime warehouses along the Karaköy quay, the Bosphorus Museum bridges Anatolian archaeology, Iznik ceramic heritage, and contemporary artistic inquiry.'}
              </p>

              <p className="text-sm leading-relaxed text-[#44403C]">
                {lang === 'tr'
                  ? 'Kâr amacı gütmeyen Boğaziçi Kültür Vakfı bünyesinde faaliyet gösteren kurumumuz; bilimsel konservasyon araştırmalarını açık erişimli dijital arşivle birleştirerek her yaştan ve her erişim ihtiyacından ziyaretçiye eşit kültürel katılım sunar.'
                  : 'Operating under the non-profit Bosphorus Cultural Foundation, the institution pairs scientific conservation research with an open-access digital archive and barrier-free public education.'}
              </p>

              <dl className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E2DDD3] text-center sm:text-left">
                <div>
                  <dt className="text-[11px] font-mono uppercase text-[#78716C]">
                    {lang === 'tr' ? 'Kuruluş' : 'Founded'}
                  </dt>
                  <dd className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
                    2018
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase text-[#78716C]">
                    {lang === 'tr' ? 'Envanter Eseri' : 'Cataloged Works'}
                  </dt>
                  <dd className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
                    1.420+
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase text-[#78716C]">
                    {lang === 'tr' ? 'Galeri Alanı' : 'Gallery Area'}
                  </dt>
                  <dd className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
                    8.500 m²
                  </dd>
                </div>
              </dl>
            </div>

            {/* Press Releases */}
            <div className="lg:col-span-6 bg-white border border-[#E2DDD3] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-2 text-[#8B3A1E]">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                    <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                      {lang === 'tr' ? 'Resmi Basın Bültenleri' : 'Official Press Releases'}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#78716C]">basin@bogazicimuzesi.org</span>
                </div>

                <div className="divide-y divide-[#E2DDD3]">
                  {PRESS_RELEASES.map((pr) => (
                    <article key={pr.id} className="py-4 first:pt-0">
                      <p className="font-mono text-xs text-[#78716C] tabular-nums mb-1">
                        {pr.date[lang]} · {pr.code}
                      </p>
                      <h4 className="font-serif text-lg font-semibold text-[#1C1917] mb-1.5">
                        {pr.title[lang]}
                      </h4>
                      <p className="text-xs text-[#44403C] leading-relaxed mb-2.5">
                        {pr.summary[lang]}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveRelease(pr)}
                        className="text-xs font-semibold text-[#8B3A1E] hover:text-[#1C1917] cursor-pointer"
                      >
                        {lang === 'tr' ? 'Tam Metni Oku →' : 'Read Full Release →'}
                      </button>
                    </article>
                  ))}
                </div>
              </div>

              {/* High-Resolution Press Images */}
              <div className="pt-5 mt-4 border-t border-[#E2DDD3]">
                <p className="font-mono text-xs uppercase tracking-wider text-[#57534E] mb-3">
                  {lang === 'tr'
                    ? 'Yüksek Çözünürlüklü Basın Görselleri (Medya Kullanımına Açık)'
                    : 'High-Resolution Press Kit Images (Editorial Clearance)'}
                </p>
                <div className="space-y-2">
                  {pressAssets.map((asset) => (
                    <div
                      key={asset.id}
                      className="flex items-center justify-between gap-3 p-2.5 bg-[#FBF9F5] border border-[#E2DDD3] text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#1C1917] truncate">
                          {asset.title[lang]}
                        </p>
                        <p className="text-[11px] text-[#78716C]">{asset.credit}</p>
                      </div>
                      <a
                        href={asset.src}
                        download={asset.filename}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#C9C1B2] bg-white hover:bg-[#1C1917] hover:text-white transition-colors shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'tr' ? 'İndir' : 'Download'}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. Museum Shop, Membership & Support */}
      <section id="magaza" className="py-16 lg:py-24 border-b border-[#E2DDD3] bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Museum Shop */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-[#8B3A1E] mb-2">
                  {lang === 'tr' ? '07. Müze Mağazası ve Destek' : '07. Museum Shop & Support'}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance">
                  {lang === 'tr'
                    ? 'Sergi Katalogları, El Yapımı Edisyonlar ve Üyelik Programları'
                    : 'Curated Publications, Artisan Editions & Patronage'}
                </h2>
              </div>

              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DF] border border-[#D6CEBE]">
                {(
                  [
                    { id: 'all', label: lang === 'tr' ? 'Tümü' : 'All' },
                    { id: 'publication', label: lang === 'tr' ? 'Yayınlar' : 'Books' },
                    { id: 'ceramic', label: lang === 'tr' ? 'Edisyonlar' : 'Objects' },
                    { id: 'print', label: lang === 'tr' ? 'Baskılar' : 'Prints' },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setShopCategory(c.id)}
                    className={`px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      shopCategory === c.id
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-white border border-[#E2DDD3] flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[#EBE6DF] border-b border-[#E2DDD3] overflow-hidden">
                      <MuseumImage
                        src={product.image}
                        alt={product.title[lang]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] mb-1">
                        {product.categoryLabel[lang]}
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-[#1C1917] leading-snug mb-1.5">
                        {product.title[lang]}
                      </h3>
                      <p className="text-xs text-[#57534E] leading-relaxed">
                        {product.subtitle[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-[#EFECE6] flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                      ₺{product.price.toLocaleString('tr-TR')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1C1917] text-white hover:bg-[#8B3A1E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'tr' ? 'Sepete Ekle' : 'Add to Bag'}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Membership & Conservation Donation */}
          <div className="bg-[#F2EFE9]/70 border border-[#D6CEBE] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-[#8B3A1E]">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  {lang === 'tr' ? 'Üyelik ve Koruma Fonu' : 'Membership & Conservation Fund'}
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                {lang === 'tr'
                  ? 'Boğaziçi Müzesi Dostları Programına Katılın'
                  : 'Join the Bosphorus Museum Patron Circle'}
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed">
                {lang === 'tr'
                  ? 'Yıllık üyelik ve bağış gelirlerinin tamamı Anadolu eserlerinin bilimsel konservasyon çalışmalarına ve devlet okulları için ücretsiz müze eğitimi fonuna aktarılır.'
                  : '100% of annual patronage and conservation contributions directly fund stone and ceramic restoration research as well as complimentary public school education programs.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {MEMBERSHIP_TIERS.map((tier) => {
                  const selected = selectedTierId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`text-left p-4 border transition-colors cursor-pointer flex flex-col justify-between ${
                        selected
                          ? 'bg-white border-[#8B3A1E]'
                          : 'bg-[#FBF9F5] border-[#D6CEBE] hover:bg-white'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#1C1917] mb-1">
                          {tier.name[lang]}
                        </p>
                        <p className="font-mono text-lg font-semibold text-[#8B3A1E] tabular-nums mb-3">
                          ₺{tier.annualPrice.toLocaleString('tr-TR')}
                          <span className="text-[11px] text-[#78716C] font-normal">
                            /{lang === 'tr' ? 'yıl' : 'yr'}
                          </span>
                        </p>
                      </div>
                      <ul className="space-y-1.5 text-[11px] text-[#44403C]">
                        {tier.benefits.map((b, i) => (
                          <li key={i} className="leading-snug">
                            • {b[lang]}
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E2DDD3] p-6">
              {supportSubmitted ? (
                <div className="space-y-4 py-4">
                  <div className="flex items-center gap-2 text-[#14532D] font-semibold text-sm">
                    <Check className="w-5 h-5" />
                    <span>
                      {lang === 'tr'
                        ? 'Üyelik & Destek Talebiniz Kaydedildi'
                        : 'Patronage & Support Recorded'}
                    </span>
                  </div>
                  <p className="font-mono text-base font-semibold text-[#1C1917] tabular-nums">
                    {supportSubmitted}
                  </p>
                  <p className="text-xs text-[#44403C] leading-relaxed">
                    {lang === 'tr'
                      ? `Teşekkür ederiz ${supportName}. Üyelik kartınız ve bağış makbuzunuz ${supportEmail} adresine iletilmiştir.`
                      : `Thank you, ${supportName}. Your patronage credentials and tax receipt have been sent to ${supportEmail}.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSupportSubmitted(null)}
                    className="px-4 py-2 text-xs font-medium border border-[#D6CEBE] hover:bg-[#F2EFE9] cursor-pointer"
                  >
                    {lang === 'tr' ? 'Yeni İşlem' : 'New Application'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSupportSubmit} className="space-y-4">
                  <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                    {lang === 'tr'
                      ? 'Üyelik Başvurusu ve Ek Bağış'
                      : 'Membership Enrollment & Donation'}
                  </h4>

                  <div>
                    <label className="block text-xs font-medium text-[#1C1917] mb-1.5">
                      {lang === 'tr'
                        ? 'Koruma Fonu Ek Bağış Tutarı (Opsiyonel)'
                        : 'Conservation Fund Contribution (Optional)'}
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {[0, 250, 500, 1000].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setDonationAmount(amt)}
                          className={`py-2 text-xs font-mono border cursor-pointer tabular-nums ${
                            donationAmount === amt
                              ? 'bg-[#1C1917] text-white border-[#1C1917]'
                              : 'bg-[#FBF9F5] text-[#1C1917] border-[#C9C1B2]'
                          }`}
                        >
                          {amt === 0 ? (lang === 'tr' ? 'Yok' : 'None') : `₺${amt}`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1C1917] mb-1">
                      {lang === 'tr' ? 'Ad Soyad / Kurum' : 'Full Name / Organization'}
                    </label>
                    <input
                      type="text"
                      required
                      value={supportName}
                      onChange={(e) => setSupportName(e.target.value)}
                      placeholder={lang === 'tr' ? 'Ad Soyad' : 'Full Name'}
                      className="w-full px-3 py-2.5 text-sm bg-[#FBF9F5] border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1C1917] mb-1">
                      {lang === 'tr' ? 'E-posta Adresi' : 'Email Address'}
                    </label>
                    <input
                      type="email"
                      required
                      value={supportEmail}
                      onChange={(e) => setSupportEmail(e.target.value)}
                      placeholder="destekci@eposta.com"
                      className="w-full px-3 py-2.5 text-sm bg-[#FBF9F5] border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 min-h-[44px] text-sm font-medium bg-[#8B3A1E] text-white hover:bg-[#702D16] transition-colors cursor-pointer"
                  >
                    {lang === 'tr'
                      ? 'Üyelik ve Destek Talebini Onayla'
                      : 'Confirm Membership & Support'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Press Release Modal */}
      {activeRelease && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeRelease.title[lang]}
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
        >
          <div className="bg-[#FBF9F5] border border-[#D6CEBE] max-w-2xl w-full p-6 sm:p-8 space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-[#E2DDD3] pb-3">
              <div>
                <p className="font-mono text-xs text-[#8B3A1E]">
                  {activeRelease.date[lang]} · {activeRelease.code}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                  {activeRelease.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveRelease(null)}
                aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
                className="p-2 border border-[#D6CEBE] hover:bg-[#F2EFE9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#292524]">
              {activeRelease.body[lang]}
            </p>
            <div className="pt-3 border-t border-[#E2DDD3] flex items-center justify-between text-xs text-[#57534E]">
              <span>
                {lang === 'tr'
                  ? 'Medya İletişim: basin@bogazicimuzesi.org'
                  : 'Press Desk: basin@bogazicimuzesi.org'}
              </span>
              <button
                type="button"
                onClick={() => setActiveRelease(null)}
                className="px-4 py-2 font-medium bg-[#1C1917] text-white cursor-pointer"
              >
                {lang === 'tr' ? 'Kapat' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
