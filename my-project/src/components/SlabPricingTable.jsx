import { formatINR } from '../utils/format';

function SlabPricingTable({ slabPricing, unit, currentLots = 0 }) {
  const unitLabel = unit === 'meter' ? '/m' : '/pc';

  return (
    <div className="rounded-xl border border-[#E8E4DC] overflow-hidden">
      <div className="bg-[#F4F1EA] px-3 py-1.5 text-[11px] font-bold text-[#1E3A5F] uppercase tracking-wide">
        Tiered Wholesale Rates
      </div>
      <div className="grid grid-cols-3 divide-x divide-[#E8E4DC] bg-white">
        {slabPricing.map((slab, idx) => {
          const next = slabPricing[idx + 1];
          const isCurrent =
            currentLots >= slab.minLots && (!next || currentLots < next.minLots);
          return (
            <div
              key={slab.maxLabel}
              className={`p-2.5 text-center transition ${
                isCurrent ? 'bg-[#EDF7F1]' : ''
              }`}
            >
              <p className="text-[10.5px] font-semibold text-[#64748B]">{slab.maxLabel}</p>
              <p
                className={`mt-0.5 text-[13.5px] font-extrabold ${
                  isCurrent ? 'text-[#219653]' : 'text-[#1E3A5F]'
                }`}
              >
                {formatINR(slab.price)}
                <span className="text-[10px] font-medium text-[#64748B]">{unitLabel}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SlabPricingTable;
