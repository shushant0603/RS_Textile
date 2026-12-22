import { ChevronLeft, Minus, Plus, Trash2 } from 'lucide-react';
import WhatsAppOrderButton from '../components/WhatsAppOrderButton';
import {
  calculateBagTotals,
  calculateLineSubtotal,
  formatINR,
} from '../utils/format';

function InquiryBagScreen({
  buyer,
  onUpdateBuyer,
  cart,
  onUpdateCartLots,
  onRemoveEntry,
  onBack,
  onBrowseCatalog,
  onSendOrder,
}) {
  const totals = calculateBagTotals(cart);

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-md border-b border-[#E8E4DC] px-4 py-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="w-9 h-9 rounded-full bg-white border border-[#E8E4DC] flex items-center justify-center text-[#1A1D20] active:scale-95 transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="text-center leading-tight">
          <h1 className="text-[17px] font-bold text-[#1A1D20]">Inquiry Bag</h1>
          <p className="text-[11px] font-medium text-[#64748B]">
            Review &amp; Bulk Order Estimate
          </p>
        </div>
        <span className="w-9" aria-hidden="true" />
      </header>

      <div className="px-4 pt-3.5 space-y-3.5">
        {/* Buyer Details Card */}
        <section className="bg-white rounded-2xl border border-[#E8E4DC] p-4 shadow-[0_3px_12px_rgba(24,50,84,0.03)] space-y-2.5">
          <div className="pb-2 border-b border-[#F1EDE5]">
            <h2 className="text-[15px] font-bold text-[#1A1D20]">
              {buyer.shopName || 'Your Garment Shop'}
            </h2>
            <p className="text-[11.5px] text-[#64748B]">
              {buyer.gstin ? `GSTIN: ${buyer.gstin}` : 'Add optional GSTIN for tax invoice'}
            </p>
            <p className="text-[11.5px] text-[#64748B]">
              Transport: {buyer.transport || 'Local Transport / Truck'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block">
              <span className="block text-[10px] font-bold uppercase tracking-wide text-[#64748B] mb-1">
                Shop Name
              </span>
              <input
                type="text"
                value={buyer.shopName}
                onChange={(e) => onUpdateBuyer({ shopName: e.target.value })}
                placeholder="e.g. Shyam Garments"
                className="w-full rounded-xl border border-[#E8E4DC] bg-[#F8F7F4]/70 px-2.5 py-2 text-xs font-semibold text-[#1A1D20] outline-none focus:border-[#1E3A5F]"
              />
            </label>
            <label className="block">
              <span className="block text-[10px] font-bold uppercase tracking-wide text-[#64748B] mb-1">
                City / Pincode
              </span>
              <input
                type="text"
                value={buyer.city}
                onChange={(e) => onUpdateBuyer({ city: e.target.value })}
                placeholder="e.g. Patna 800001"
                className="w-full rounded-xl border border-[#E8E4DC] bg-[#F8F7F4]/70 px-2.5 py-2 text-xs font-semibold text-[#1A1D20] outline-none focus:border-[#1E3A5F]"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block">
              <span className="block text-[10px] font-bold uppercase tracking-wide text-[#64748B] mb-1">
                GSTIN (Optional)
              </span>
              <input
                type="text"
                value={buyer.gstin}
                onChange={(e) => onUpdateBuyer({ gstin: e.target.value.toUpperCase() })}
                placeholder="10AAKCS4521M1Z5"
                className="w-full rounded-xl border border-[#E8E4DC] bg-[#F8F7F4]/70 px-2.5 py-2 text-xs text-[#1A1D20] outline-none focus:border-[#1E3A5F]"
              />
            </label>
            <label className="block">
              <span className="block text-[10px] font-bold uppercase tracking-wide text-[#64748B] mb-1">
                Transport
              </span>
              <select
                value={buyer.transport}
                onChange={(e) => onUpdateBuyer({ transport: e.target.value })}
                className="w-full rounded-xl border border-[#E8E4DC] bg-[#F8F7F4]/70 px-2 py-2 text-xs font-semibold text-[#1A1D20] outline-none focus:border-[#1E3A5F]"
              >
                <option>Local Transport / Truck</option>
                <option>Surface Courier</option>
                <option>Self Pickup (Surat Hub)</option>
              </select>
            </label>
          </div>
        </section>

        {/* Selected Items List */}
        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E8E4DC] p-6 text-center">
            <p className="text-sm font-bold text-[#1A1D20]">Your inquiry bag is empty</p>
            <p className="mt-1 text-xs text-[#64748B]">
              Browse our wholesale catalog and add fabric lots to generate an instant estimate.
            </p>
            <button
              type="button"
              onClick={onBrowseCatalog}
              className="mt-4 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold px-5 py-2.5 shadow-xs active:scale-95 transition"
            >
              Browse Catalog →
            </button>
          </div>
        ) : (
          <>
            <section className="bg-white rounded-2xl border border-[#E8E4DC] divide-y divide-[#F1EDE5] overflow-hidden shadow-[0_3px_12px_rgba(24,50,84,0.03)]">
              {cart.map((entry) => {
                const line = calculateLineSubtotal(entry.product, entry.lots);
                return (
                  <div key={entry.key} className="p-3.5 flex items-center gap-3">
                    <img
                      src={entry.product.images?.[0]}
                      alt={entry.product.name}
                      className="w-16 h-16 rounded-xl object-cover border border-[#E8E4DC] shrink-0 bg-[#F8F7F4]"
                    />
                    <div className="flex-1 min-w-0 leading-snug">
                      <p className="text-[13px] font-bold text-[#1A1D20] truncate">
                        {entry.product.name}
                      </p>
                      <p className="text-[11px] font-medium text-[#64748B]">
                        (#{entry.product.sku})
                        {entry.selectedColor ? ` • ${entry.selectedColor}` : ''}
                      </p>
                      <p className="text-[11px] text-[#475569]">
                        {entry.lots} Lot{entry.lots > 1 ? 's' : ''} ({line.totalMeters}m)
                      </p>
                      <p className="text-[13px] font-extrabold text-[#1E3A5F]">
                        {formatINR(line.subtotal)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className="inline-flex items-center gap-1 rounded-lg border border-[#DFD8CC] bg-[#F8F7F4] px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateCartLots(entry.key, entry.lots - 1)}
                          aria-label="Decrease lot"
                          className="w-6 h-6 rounded flex items-center justify-center text-[#1A1D20] hover:bg-white"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="min-w-[18px] text-center text-xs font-bold text-[#1A1D20]">
                          {entry.lots}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateCartLots(entry.key, entry.lots + 1)}
                          aria-label="Increase lot"
                          className="w-6 h-6 rounded flex items-center justify-center text-[#1A1D20] hover:bg-white"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveEntry(entry.key)}
                        aria-label="Remove item"
                        className="text-[#94A3B8] hover:text-[#DC2626] p-1 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>

            {/* Volume Discount Banner */}
            {totals.volumeDiscount > 0 && (
              <div className="rounded-xl bg-[#FFF6E5] border border-[#EBD19B] px-3.5 py-2.5 text-center text-[12.5px] font-bold text-[#8A5A12]">
                🎉 Volume Discount Applied (-{formatINR(totals.volumeDiscount)})
              </div>
            )}

            {/* Dynamic Estimate Card */}
            <section className="bg-white rounded-2xl border border-[#E8E4DC] p-4 shadow-[0_3px_12px_rgba(24,50,84,0.03)] space-y-2 text-[13px]">
              <div className="flex items-center justify-between text-[#475569]">
                <span>Subtotal ({cart.length} Item{cart.length === 1 ? '' : 's'}):</span>
                <strong className="text-[#1A1D20]">{formatINR(totals.subtotal)}</strong>
              </div>
              {totals.volumeDiscount > 0 && (
                <div className="flex items-center justify-between text-[#219653]">
                  <span>Volume Discount:</span>
                  <strong>-{formatINR(totals.volumeDiscount)}</strong>
                </div>
              )}
              <div className="flex items-center justify-between text-[#475569] pb-2 border-b border-[#F1EDE5]">
                <span>Est. GST (5%):</span>
                <strong className="text-[#1A1D20]">{formatINR(totals.gstAmount)}</strong>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[15px] font-bold text-[#1A1D20]">Estimated Total:</span>
                <strong className="text-[19px] font-extrabold text-[#1E3A5F]">
                  {formatINR(totals.estimatedTotal)}
                </strong>
              </div>
              <p className="text-[10.5px] text-[#64748B]">
                Final invoice &amp; freight confirmed upon dispatch.
              </p>
            </section>

            {/* WhatsApp Order CTA */}
            <WhatsAppOrderButton onClick={() => onSendOrder(totals)} />
          </>
        )}
      </div>
    </div>
  );
}

export default InquiryBagScreen;
