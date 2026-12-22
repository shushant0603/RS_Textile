function CategoryRow({ categories, onSelectCategory }) {
  const items = categories.filter((c) => c.id !== 'all');

  return (
    <section>
      <h2 className="px-4 text-[16px] font-bold text-[#1A1D20] mb-3">
        Shop by Fabric / Category
      </h2>
      <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1 snap-x snap-mandatory">
        {items.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className="shrink-0 w-[70px] snap-start flex flex-col items-center gap-1.5 group active:scale-95 transition"
          >
            <div className="w-[62px] h-[62px] rounded-xl bg-white border border-[#E8E4DC] overflow-hidden shadow-2xs group-hover:border-[#1E3A5F]/40 transition">
              <img
                src={cat.image}
                alt={cat.label}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[11px] font-semibold text-[#1A1D20] leading-tight text-center">
              {cat.shortLabel}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategoryRow;
