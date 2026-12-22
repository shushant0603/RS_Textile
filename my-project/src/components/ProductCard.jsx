import { Minus, Plus } from 'lucide-react';
import { formatINR } from '../utils/format';

function ProductCard({ product, lotQty, onOpenDetail, onAddLot, onUpdateLot }) {
  return (
    <article className="flex flex-col bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden shadow-[0_4px_12px_rgba(24,50,84,0.04)]">
      <button
        type="button"
        onClick={() => onOpenDetail(product)}
        className="relative aspect-[4/3] w-full bg-[#F8F7F4] overflow-hidden text-left"
      >
        <img
          src={product.images?.[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <span
          className={`absolute top-2 right-2 rounded-full px-2 py-0.5 text-[9.5px] font-bold shadow-xs ${
            product.inStock
              ? 'bg-[#219653] text-white'
              : 'bg-[#64748B] text-white'
          }`}
        >
          {product.inStock ? 'In Stock' : 'Restocking'}
        </span>
      </button>

      <div className="flex flex-col flex-1 p-2.5">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="text-left"
        >
          <h3 className="text-[13px] font-bold text-[#1A1D20] leading-snug line-clamp-2 min-h-[34px]">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 text-[10.5px] font-semibold text-[#64748B]">
          #{product.sku}
        </p>
        <p className="text-[10.5px] text-[#475569] leading-tight">
          MOQ: {product.moqLabel}
        </p>
        <p className="text-[10px] text-[#64748B] truncate">
          {product.fabric} • {product.width}
        </p>

        {/* Color swatches */}
        {product.colors?.length > 0 && (
          <div className="mt-1.5 flex items-center gap-1">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="w-3 h-3 rounded-full border border-black/15"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        )}

        <div className="mt-auto pt-2.5 flex items-center justify-between gap-1.5">
          <div className="leading-tight">
            <span className="text-[13px] font-extrabold text-[#1A1D20]">
              {formatINR(product.basePrice)}
            </span>
            <span className="text-[9.5px] text-[#64748B] block">
              / {product.unit}
            </span>
          </div>

          {lotQty > 0 ? (
            <div className="inline-flex items-center gap-1 rounded-lg bg-[#219653] text-white px-1 py-1 shadow-xs">
              <button
                type="button"
                onClick={() => onUpdateLot(product.id, lotQty - 1)}
                aria-label="Decrease lots"
                className="w-5 h-5 rounded bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="min-w-[16px] text-center text-[11px] font-bold">
                {lotQty}
              </span>
              <button
                type="button"
                onClick={() => onUpdateLot(product.id, lotQty + 1)}
                aria-label="Increase lots"
                className="w-5 h-5 rounded bg-white/15 hover:bg-white/25 flex items-center justify-center"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onAddLot(product)}
              className="rounded-lg border border-[#1E3A5F]/25 bg-[#F8F7F4] hover:bg-[#1E3A5F] hover:text-white text-[#1E3A5F] text-[10.5px] font-bold px-2.5 py-1.5 transition active:scale-95 whitespace-nowrap"
            >
              + Add Lot
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
