import React, { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Language, ShopProduct } from '../data/museumData';
import { MuseumImage } from './MuseumImage';

export interface CartItem {
  product: ShopProduct;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
  lang: Language;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
  lang,
}) => {
  const [orderDone, setOrderDone] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setOrderDone(`BM-SHOP-${Math.floor(10000 + Math.random() * 89999)}`);
    onClear();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'tr' ? 'Müze Mağazası Sepeti' : 'Museum Shop Bag'}
      className="fixed inset-0 z-50 bg-black/55 flex justify-end"
    >
      <div className="bg-[#FBF9F5] border-l border-[#D6CEBE] w-full max-w-md h-full flex flex-col justify-between">
        <div className="px-6 py-4 border-b border-[#E2DDD3] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#8B3A1E]" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
              {lang === 'tr' ? 'Müze Mağazası Sepeti' : 'Museum Shop Bag'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setOrderDone(null);
              onClose();
            }}
            aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
            className="w-9 h-9 inline-flex items-center justify-center border border-[#D6CEBE] hover:bg-[#F2EFE9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {orderDone ? (
            <div className="bg-[#F2EFE9] border border-[#D6CEBE] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#14532D] font-semibold text-sm">
                <Check className="w-5 h-5" />
                <span>
                  {lang === 'tr' ? 'Siparişiniz Onaylandı' : 'Order Confirmed'}
                </span>
              </div>
              <p className="font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
                {orderDone}
              </p>
              <p className="text-xs text-[#44403C] leading-relaxed">
                {lang === 'tr'
                  ? 'Ürünleriniz Müze Mağazası kargo birimi veya Karaköy gişe teslimatı için hazırlanmaktadır.'
                  : 'Your museum editions are being prepared for dispatch or pickup at the Karaköy Shop Desk.'}
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="font-serif text-lg text-[#1C1917]">
                {lang === 'tr' ? 'Sepetiniz şu an boş.' : 'Your bag is currently empty.'}
              </p>
              <p className="text-xs text-[#57534E]">
                {lang === 'tr'
                  ? 'Sergi katalogları ve sınırlı üretim seramikleri inceleyebilirsiniz.'
                  : 'Browse exhibition monographs and numbered artisan editions.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E2DDD3]">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="py-4 flex gap-4">
                  <div className="w-16 h-16 shrink-0 border border-[#E2DDD3] bg-[#EBE6DF] overflow-hidden">
                    <MuseumImage
                      src={product.image}
                      alt={product.title[lang]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1C1917] leading-snug">
                      {product.title[lang]}
                    </p>
                    <p className="font-mono text-xs text-[#57534E] tabular-nums mt-0.5">
                      ₺{product.price.toLocaleString('tr-TR')}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#C9C1B2] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#F2EFE9] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-mono tabular-nums">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#F2EFE9] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={lang === 'tr' ? 'Kaldır' : 'Remove'}
                        className="p-1.5 text-[#78716C] hover:text-[#8B3A1E] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !orderDone && (
          <div className="p-6 border-t border-[#E2DDD3] bg-[#F2EFE9]/70 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#44403C]">
                {lang === 'tr' ? 'Ara Toplam' : 'Subtotal'}
              </span>
              <span className="font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
                ₺{subtotal.toLocaleString('tr-TR')}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3 min-h-[44px] text-sm font-medium bg-[#8B3A1E] text-white hover:bg-[#702D16] transition-colors cursor-pointer"
            >
              {lang === 'tr' ? 'Siparişi Tamamla' : 'Complete Order'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
