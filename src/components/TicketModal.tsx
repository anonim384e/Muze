import React, { useMemo, useState } from 'react';
import { Check, Minus, Plus, QrCode, Ticket, X } from 'lucide-react';
import { Language, TICKET_TIERS } from '../data/museumData';

interface TicketModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
}

const TIME_SLOTS = ['10:00', '11:30', '13:30', '15:00', '17:00'];

export const TicketModal: React.FC<TicketModalProps> = ({ open, onClose, lang }) => {
  const [visitDate, setVisitDate] = useState('2026-11-20');
  const [timeSlot, setTimeSlot] = useState('11:30');
  const [quantities, setQuantities] = useState<Record<string, number>>({
    adult: 1,
    reduced: 0,
    family: 0,
    audio: 0,
  });
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const totalAmount = useMemo(() => {
    return TICKET_TIERS.reduce(
      (sum, tier) => sum + (quantities[tier.id] || 0) * tier.price,
      0
    );
  }, [quantities]);

  const totalAdmissions =
    (quantities.adult || 0) + (quantities.reduced || 0) + (quantities.family || 0);

  if (!open) return null;

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(12, (prev[id] || 0) + delta)),
    }));
  };

  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalAdmissions === 0) return;
    setConfirmationCode(`BM-${Math.floor(1000000 + Math.random() * 8999999)}`);
  };

  const resetAndClose = () => {
    setConfirmationCode(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'tr' ? 'Online Bilet Satın Alma' : 'Online Ticket Purchase'}
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
    >
      <div className="bg-[#FBF9F5] border border-[#D6CEBE] max-w-2xl w-full max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#FBF9F5] border-b border-[#E2DDD3] px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Ticket className="w-5 h-5 text-[#8B3A1E]" aria-hidden="true" />
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
              {lang === 'tr' ? 'Online Bilet Satın Alma Modülü' : 'Online Timed-Entry Ticketing'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
            className="w-10 h-10 inline-flex items-center justify-center border border-[#D6CEBE] hover:bg-[#F2EFE9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmationCode ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="bg-[#F2EFE9] border border-[#D6CEBE] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#14532D] text-sm font-semibold">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>
                    {lang === 'tr' ? 'Dijital Giriş Biletiniz Hazır' : 'Your Digital Pass is Ready'}
                  </span>
                </div>
                <p className="font-mono text-2xl font-semibold text-[#1C1917] tabular-nums">
                  {confirmationCode}
                </p>
                <p className="text-xs text-[#44403C]">
                  {visitorName} · {visitDate} · {timeSlot}
                </p>
                <p className="text-xs text-[#57534E]">
                  {lang === 'tr'
                    ? `Toplam Ödenen: ₺${totalAmount.toLocaleString('tr-TR')} · Onay e-postası ${visitorEmail} adresine iletildi.`
                    : `Total Paid: ₺${totalAmount.toLocaleString('tr-TR')} · Confirmation sent to ${visitorEmail}.`}
                </p>
              </div>
              <div className="p-4 bg-white border border-[#D6CEBE] flex flex-col items-center shrink-0">
                <QrCode className="w-20 h-20 text-[#1C1917]" aria-hidden="true" />
                <span className="font-mono text-[10px] text-[#78716C] mt-1.5">
                  KARAKÖY TURNİKE QR
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 text-xs font-medium border border-[#C9C1B2] bg-white hover:bg-[#F2EFE9] cursor-pointer"
              >
                {lang === 'tr' ? 'Bileti Yazdır / PDF' : 'Print / Save PDF'}
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-5 py-2.5 text-xs font-medium bg-[#1C1917] text-white hover:bg-[#8B3A1E] cursor-pointer"
              >
                {lang === 'tr' ? 'Tamamla' : 'Done'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCompleteBooking} className="p-6 sm:p-8 space-y-6">
            {/* Date & Time Slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#1C1917] mb-1.5">
                  {lang === 'tr' ? 'Ziyaret Tarihi' : 'Visit Date'}
                </label>
                <input
                  type="date"
                  required
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#1C1917] mb-1.5">
                  {lang === 'tr' ? 'Giriş Seansı' : 'Entry Time Slot'}
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`px-3 py-2 text-xs font-mono border cursor-pointer tabular-nums ${
                        timeSlot === slot
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-white text-[#1C1917] border-[#C9C1B2] hover:bg-[#F2EFE9]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Ticket Tier Quantities */}
            <div className="divide-y divide-[#E2DDD3] border-t border-b border-[#E2DDD3]">
              {TICKET_TIERS.map((tier) => {
                const count = quantities[tier.id] || 0;
                return (
                  <div
                    key={tier.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1C1917]">{tier.name[lang]}</p>
                      <p className="text-xs text-[#57534E]">
                        {tier.subtitle[lang]} ·{' '}
                        <span className="font-mono font-medium text-[#1C1917]">
                          {tier.priceLabel[lang]}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQty(tier.id, -1)}
                        aria-label={`Decrease ${tier.name[lang]}`}
                        className="w-9 h-9 inline-flex items-center justify-center border border-[#C9C1B2] bg-white hover:bg-[#F2EFE9] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-sm font-semibold tabular-nums">
                        {count}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(tier.id, 1)}
                        aria-label={`Increase ${tier.name[lang]}`}
                        className="w-9 h-9 inline-flex items-center justify-center border border-[#C9C1B2] bg-white hover:bg-[#F2EFE9] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Visitor Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#1C1917] mb-1">
                  {lang === 'tr' ? 'Ziyaretçi Adı Soyadı' : 'Visitor Full Name'}
                </label>
                <input
                  type="text"
                  required
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder={lang === 'tr' ? 'Örn. Deniz Aydın' : 'e.g. Deniz Aydın'}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#1C1917] mb-1">
                  {lang === 'tr' ? 'E-posta (QR Bilet Gönderimi)' : 'Email (For QR Pass)'}
                </label>
                <input
                  type="email"
                  required
                  value={visitorEmail}
                  onChange={(e) => setVisitorEmail(e.target.value)}
                  placeholder="ziyaretci@eposta.com"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#C9C1B2] focus:outline-none focus:border-[#8B3A1E]"
                />
              </div>
            </div>

            {/* Summary & Submit */}
            <div className="pt-4 border-t border-[#E2DDD3] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#57534E]">
                  {lang === 'tr' ? 'Toplam Ödenecek Tutar' : 'Total Due'}
                </p>
                <p className="font-mono text-2xl font-semibold text-[#1C1917] tabular-nums">
                  ₺{totalAmount.toLocaleString('tr-TR')}
                </p>
              </div>
              <button
                type="submit"
                disabled={totalAdmissions === 0}
                className="px-6 py-3 min-h-[44px] text-sm font-medium bg-[#8B3A1E] text-white hover:bg-[#702D16] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {lang === 'tr' ? 'QR Biletimi Oluştur' : 'Generate QR Ticket'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
