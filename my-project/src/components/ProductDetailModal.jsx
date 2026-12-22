import { useState } from 'react';
import { Truck, X } from 'lucide-react';
import SlabPricingTable from './SlabPricingTable';
import { formatINR } from '../utils/format';

function ProductDetailModal({ product, lotQty, onClose, onAddWithColor }) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    () => product?.colors?.[0]?.name || 'Assorted Set'
  );

  if (!product) return null;

  const images = product.images?.length ? product.images : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90dvh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl border border-[#E8E4DC] shadow-2xl"
      >
        <div className="relative aspect-[4/3] bg-[#F8F7F4]">
          <img
            src={images[activeImageIdx] || images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    activeImageIdx === idx ? 'w-6 bg-[#1E3A5F]' : 'w-2 bg-white/80'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="p-4 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold text-[#C28E36] uppercase tracking-wide">
                SKU #{product.sku} • MOQ {product.moqLabel}
              </p>
              <h2 className="text-[18px] font-extrabold text-[#1A1D20] leading-tight mt-0.5">
                {product.name}
              </h2>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[18px] font-extrabold text-[#1E3A5F]">
                {formatINR(product.basePrice)}
              </p>
              <p className="text-[10.5px] text-[#64748B]">/{product.unit} + GST</p>
            </div>
          </div>

          <p className="text-[13px] text-[#475569] leading-relaxed">
            {product.description}
          </p>

          {/* Color Selector */}
          {product.colors?.length > 0 && (
            <div>
              <p className="text-xs font-bold text-[#1A1D20] mb-2">
                Shade Variant: <span className="text-[#1E3A5F]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                        active
                          ? 'border-[#1E3A5F] bg-[#1E3A5F]/10 text-[#1E3A5F]'
                          : 'border-[#E8E4DC] bg-white text-[#475569]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/15"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tiered Wholesale Slab Table */}
          <SlabPricingTable
            slabPricing={product.slabPricing}
            unit={product.unit}
            currentLots={lotQty || 1}
          />

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs bg-[#F8F7F4] rounded-xl p-3 border border-[#E8E4DC]">
            <div>
              <span className="text-[#64748B] block text-[10.5px]">Fabric</span>
              <strong className="text-[#1A1D20]">{product.fabric}</strong>
            </div>
            <div>
              <span className="text-[#64748B] block text-[10.5px]">Weight / GSM</span>
              <strong className="text-[#1A1D20]">{product.gsm}</strong>
            </div>
            <div>
              <span className="text-[#64748B] block text-[10.5px]">Width</span>
              <strong className="text-[#1A1D20]">{product.width}</strong>
            </div>
            <div>
              <span className="text-[#64748B] block text-[10.5px]">Care</span>
              <strong className="text-[#1A1D20] line-clamp-1">{product.care}</strong>
            </div>
          </div>

          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#219653]">
            <Truck className="w-4 h-4 shrink-0" />
            <span>{product.dispatchTime}</span>
          </p>

          <button
            type="button"
            onClick={() => {
              onAddWithColor(product, selectedColor);
              onClose();
            }}
            className="w-full rounded-xl bg-[#1E3A5F] hover:bg-[#152B47] text-white font-bold text-sm py-3.5 shadow-md active:scale-[0.985] transition"
          >
            {lotQty > 0
              ? `Add Another Lot (${product.moqLabel})`
              : `Add to Inquiry Bag • ${product.moqLabel}`}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailModal;
