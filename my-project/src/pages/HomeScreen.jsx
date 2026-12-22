import { Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import CategoryRow from '../components/CategoryRow';
import { formatINR } from '../utils/format';

function HomeScreen({
  categories,
  highlights,
  products,
  searchQuery,
  onSearchChange,
  onOpenSearchCatalog,
  onSelectCategory,
  onSelectHighlight,
  onOpenProduct,
  showInstall,
  onInstall,
  onDismissInstall,
  showNotifications,
  onToggleNotifications,
}) {
  const trending = products.filter((p) => p.inStock).slice(0, 4);

  return (
    <div className="pb-24">
      <Navbar
        showInstall={showInstall}
        onInstall={onInstall}
        onDismissInstall={onDismissInstall}
        showNotifications={showNotifications}
        onToggleNotifications={onToggleNotifications}
      />

      <div className="space-y-5 pt-4">
        {/* Greeting + Search */}
        <section className="px-4">
          <h2 className="text-[19px] font-extrabold tracking-tight text-[#1A1D20]">
            Men&apos;s Shirting &amp; Suiting Wholesale
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onOpenSearchCatalog(searchQuery);
            }}
            className="mt-2.5 flex items-center gap-2 bg-white border border-[#DFD8CC] rounded-xl px-3.5 py-2.5 shadow-[0_2px_10px_rgba(24,50,84,0.04)] focus-within:border-[#1E3A5F] transition"
          >
            <Search className="w-4 h-4 text-[#64748B] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search shirting, suiting, linen, checks, SKU..."
              className="w-full bg-transparent text-[13px] text-[#1A1D20] placeholder-[#8290A2] outline-none"
            />
          </form>
        </section>

        {/* Shop by Fabric / Category */}
        <CategoryRow
          categories={categories}
          onSelectCategory={onSelectCategory}
        />

        {/* New Stock Arrivals (Stories row) */}
        <section>
          <h2 className="px-4 text-[16px] font-bold text-[#1A1D20] mb-3">
            New Stock Arrivals
          </h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1 snap-x snap-mandatory">
            {highlights.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectHighlight(item)}
                className="shrink-0 w-[76px] snap-start flex flex-col items-center gap-1.5 group active:scale-95 transition"
              >
                <span className="p-[2px] rounded-full border-2 border-[#1E3A5F]/75 shadow-2xs">
                  <span className="block w-[66px] h-[66px] rounded-full overflow-hidden border-2 border-[#F8F7F4] bg-white">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </span>
                </span>
                <span className="text-[10.5px] font-semibold text-[#1A1D20] leading-tight text-center">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Trending Wholesale Lots */}
        <section>
          <div className="px-4 flex items-center justify-between mb-3">
            <h2 className="text-[16px] font-bold text-[#1A1D20]">
              Trending Wholesale Lots
            </h2>
            <button
              type="button"
              onClick={() => onOpenSearchCatalog('')}
              className="text-xs font-bold text-[#1E3A5F] hover:underline"
            >
              View All →
            </button>
          </div>

          <div className="flex gap-3.5 overflow-x-auto no-scrollbar px-4 pb-2 snap-x snap-mandatory">
            {trending.map((product) => {
              const bestSlab = product.slabPricing?.[product.slabPricing.length - 1];
              return (
                <article
                  key={product.id}
                  onClick={() => onOpenProduct(product)}
                  className="shrink-0 w-[228px] snap-start bg-white rounded-2xl border border-[#E8E4DC] overflow-hidden shadow-[0_6px_16px_rgba(24,50,84,0.06)] cursor-pointer active:scale-[0.98] transition"
                >
                  <div className="relative h-[132px] w-full bg-white">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 right-2.5 rounded-full bg-[#219653] text-white px-2.5 py-0.5 text-[10px] font-bold shadow-xs">
                      In Stock
                    </span>
                  </div>

                  <div className="p-3 leading-snug">
                    <h3 className="text-[14px] font-bold text-[#1A1D20] truncate">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-[11px] text-[#64748B]">
                      SKU: #{product.sku}
                    </p>
                    <p className="text-[11px] text-[#475569]">
                      MOQ: {product.moqLabel}
                    </p>
                    <p className="mt-0.5 text-[12px] font-bold text-[#1E3A5F]">
                      Wholesale: {formatINR(product.basePrice)}/{product.unit}
                    </p>
                    {bestSlab && bestSlab.price < product.basePrice && (
                      <p className="text-[11px] font-semibold text-[#219653]">
                        Bulk Slab: {formatINR(bestSlab.price)} ({bestSlab.maxLabel})
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

export default HomeScreen;
