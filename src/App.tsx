/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Language, ShopProduct, UI_COPY } from './data/museumData';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { VisitPracticalSection } from './components/VisitPracticalSection';
import { ExhibitionsSection } from './components/ExhibitionsSection';
import { CollectionSection } from './components/CollectionSection';
import { DigitalExperienceSection } from './components/DigitalExperienceSection';
import { EducationPressShopSection } from './components/EducationPressShopSection';
import { TicketModal } from './components/TicketModal';
import { CartDrawer, CartItem } from './components/CartDrawer';

export default function App() {
  const [lang, setLang] = useState<Language>('tr');
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [requestedTrackId, setRequestedTrackId] = useState<string | null>(null);
  const [externalArtifactId, setExternalArtifactId] = useState<string | null>(null);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleQuota = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const handleAddToCart = (product: ShopProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const t = UI_COPY[lang];

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <TopBar
        lang={lang}
        onToggleLang={setLang}
        onOpenTickets={() => setTicketModalOpen(true)}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection lang={lang} onOpenTickets={() => setTicketModalOpen(true)} />

        <VisitPracticalSection
          lang={lang}
          onOpenTickets={() => setTicketModalOpen(true)}
        />

        <ExhibitionsSection
          lang={lang}
          onOpenTickets={() => setTicketModalOpen(true)}
        />

        <CollectionSection
          lang={lang}
          onSelectAudioTrack={(trackId) => setRequestedTrackId(trackId)}
          externalArtifactId={externalArtifactId}
          onClearExternalArtifact={() => setExternalArtifactId(null)}
        />

        <DigitalExperienceSection
          lang={lang}
          requestedTrackId={requestedTrackId}
          onInspectArtifact={(artifactId) => setExternalArtifactId(artifactId)}
        />

        <EducationPressShopSection lang={lang} onAddToCart={handleAddToCart} />
      </main>

      {/* Institutional Footer */}
      <footer className="bg-[#181615] text-[#EBE6DF] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            <div className="md:col-span-5 space-y-3">
              <p className="font-serif text-2xl font-semibold text-white">{t.brandFull}</p>
              <p className="text-xs text-[#A8A29E] leading-relaxed max-w-sm">
                {lang === 'tr'
                  ? 'Kemankeş Karamustafa Paşa Mah., Rıhtım Cad. No: 42, 34425 Karaköy / Beyoğlu, İstanbul · Tel: +90 (212) 244 00 42'
                  : 'Kemankeş Karamustafa Paşa, Rıhtım St. No: 42, 34425 Karaköy / Beyoğlu, Istanbul · Tel: +90 (212) 244 00 42'}
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-xs">
              <p className="font-mono uppercase tracking-wider text-[#A8A29E] mb-3">
                {lang === 'tr' ? 'Ziyaret & Programlar' : 'Visit & Programs'}
              </p>
              <ul className="space-y-1.5">
                <li>
                  <a href="#ziyaret" className="hover:text-white transition-colors">
                    {lang === 'tr' ? 'Saatler ve Bilet Ücretleri' : 'Hours & Admission'}
                  </a>
                </li>
                <li>
                  <a href="#ulasim" className="hover:text-white transition-colors">
                    {lang === 'tr' ? 'Ulaşım ve Harita' : 'Directions & Map'}
                  </a>
                </li>
                <li>
                  <a href="#erisilebilirlik" className="hover:text-white transition-colors">
                    {lang === 'tr' ? 'Erişilebilirlik ve Kurallar' : 'Accessibility & Rules'}
                  </a>
                </li>
                <li>
                  <a href="#egitim" className="hover:text-white transition-colors">
                    {lang === 'tr' ? 'Okul Randevu & Atölyeler' : 'School & Workshop Booking'}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2 text-xs">
              <p className="font-mono uppercase tracking-wider text-[#A8A29E] mb-3">
                {lang === 'tr' ? 'Dijital Deneyim & Kurumsal' : 'Digital & Institutional'}
              </p>
              <ul className="space-y-1.5">
                <li>
                  <a href="#koleksiyon" className="hover:text-white transition-colors">
                    {lang === 'tr' ? 'Dijital Koleksiyon Arşivi' : 'Digital Collection Archive'}
                  </a>
                </li>
                <li>
                  <a href="#sanal-tur" className="hover:text-white transition-colors">
                    {lang === 'tr' ? '360° Sanal Tur & Sesli Rehber' : '360° Virtual Tour & Audio Guide'}
                  </a>
                </li>
                <li>
                  <a href="#kurumsal" className="hover:text-white transition-colors">
                    {lang === 'tr' ? 'Basın Odası ve Görsel Kiti' : 'Press Releases & Media Kit'}
                  </a>
                </li>
                <li>
                  <a href="#magaza" className="hover:text-white transition-colors">
                    {lang === 'tr' ? 'Müze Mağazası & Üyelik' : 'Museum Shop & Patronage'}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A8A29E]">
            <p>
              © 2026 {t.brandFull}.{' '}
              {lang === 'tr' ? 'Tüm hakları saklıdır.' : 'All rights reserved.'}
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLang('tr')}
                className={`cursor-pointer ${lang === 'tr' ? 'text-white underline' : ''}`}
              >
                Türkçe
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer ${lang === 'en' ? 'text-white underline' : ''}`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </footer>

      <TicketModal
        open={ticketModalOpen}
        onClose={() => setTicketModalOpen(false)}
        lang={lang}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemove={handleRemoveCartItem}
        onClear={() => setCartItems([])}
        lang={lang}
      />
    </div>
  );
}
