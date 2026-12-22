import { useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const QUICK_FILTERS = [
  { id: 'inStock', label: 'In Stock' },
  { id: 'lowMoq', label: 'Low MOQ' },
  { id: 'bulkDiscount', label: 'Bulk Tier Discount' },
];

function CatalogScreen({
  categories,
  products,
  cart,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenDetail,
  onAddLot,
  onUpdateLot,
  onBack,
  onViewBag,
}) {
  const [activeFilters, setActiveFilters] = useState([]);
  const [maxPrice, setMaxPrice] = useState(300);
  const [showFilterSheet, setShowFilterSheet] = useState(false);

  const toggleFilter = (id) => {
    setActiveFilters((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const lotQtyById = useMemo(() => {
    const map = {};
    cart.forEach((entry) => {
      map[entry.product.id] = (map[entry.product.id] || 0) + entry.lots;
    });
    return map;
  }, [cart]);

  const totalLotsSelected = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.lots, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (activeFilters.includes('inStock') && !p.inStock) return false;
      if (activeFilters.includes('lowMoq') && !p.isLowMoq) return false;
      if (activeFilters.includes('bulkDiscount') && !p.hasBulkDiscount) return false;
      if (p.basePrice > maxPrice) return false;
      if (q) {
        return (
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, activeCategory, activeFilters, maxPrice, searchQuery]);

  return (
    <div className={totalLotsSelected > 0 ? 'pb-36' : 'pb-24'}>
      <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-md border-b border-[#E8E4DC] px-4 pt-3 pb-2.5">
        <div className="flex items-center justify-between mb-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Home"
            className="w-9 h-9 rounded-full bg-white border border-[#E8E4DC] flex items-center justify-center text-[#1A1D20] active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[17px] font-bold text-[#1A1D20]">
            Wholesale Catalog (B2B)
          </h1>
          <span className="w-9" aria-hidden="true" />
        </div>

        {/* Search + Filter Icon */}
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 bg-white border border-[#DFD8CC] rounded-xl px-3 py-2 focus-within:border-[#1E3A5F] transition">
            <Search className="w-4 h-4 text-[#64748B] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search shirting, suiting, fabric, SKU..."
              className="w-full bg-transparent text-[13px] text-[#1A1D20] placeholder-[#8290A2] outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="text-[#64748B]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowFilterSheet((prev) => !prev)}
            aria-label="Toggle price filter"
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition shrink-0 ${
              showFilterSheet
                ? 'bg-[#152B47] text-white'
                : 'bg-[#1E3A5F] text-white shadow-xs'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {showFilterSheet && (
          <div className="mt-2.5 rounded-xl bg-white border border-[#E8E4DC] p-3 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#1E3A5F]">Max Rate per Meter</span>
              <span className="font-extrabold text-[#1A1D20]">₹{maxPrice}/m</span>
            </div>
            <input
              type="range"
              min={120}
              max={300}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#1E3A5F]"
            />
          </div>
        )}

        {/* Category Pills */}
        <div className="mt-2.5 flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition border ${
                  active
                    ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                    : 'bg-white border-[#E8E4DC] text-[#475569]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Quick Filter Chips */}
        <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">
          {QUICK_FILTERS.map((chip) => {
            const active = activeFilters.includes(chip.id);
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => toggleFilter(chip.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold border transition ${
                  active
                    ? 'bg-[#EDF7F1] border-[#219653] text-[#1A7A42]'
                    : 'bg-[#F4F1EA] border-[#E8E4DC] text-[#475569]'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* 2-Column Product Grid */}
      <section className="px-4 pt-3.5">
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-white border border-[#E8E4DC] p-6 text-center">
            <p className="text-sm font-bold text-[#1A1D20]">No lots match your filters</p>
            <button
              type="button"
              onClick={() => {
                setActiveFilters([]);
                setMaxPrice(300);
                onSelectCategory('all');
                onSearchChange('');
              }}
              className="mt-2 text-xs font-bold text-[#1E3A5F] underline"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lotQty={lotQtyById[product.id] || 0}
                onOpenDetail={onOpenDetail}
                onAddLot={onAddLot}
                onUpdateLot={onUpdateLot}
              />
            ))}
          </div>
        )}
      </section>

      {/* Sticky Navy View Inquiry Bag Bar */}
      {totalLotsSelected > 0 && (
        <div className="fixed bottom-[70px] left-1/2 -translate-x-1/2 w-full max-w-md px-3.5 z-30">
          <button
            type="button"
            onClick={onViewBag}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#183254] hover:bg-[#152B47] text-white font-bold text-[14px] py-3.5 px-4 shadow-[0_10px_24px_rgba(24,50,84,0.34)] active:scale-[0.985] transition"
          >
            <span>
              {totalLotsSelected} Lot{totalLotsSelected === 1 ? '' : 's'} Selected
            </span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              View Inquiry Bag <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

export default CatalogScreen;
