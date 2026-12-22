import { CheckCircle2, X } from 'lucide-react';

function HighlightsModal({ highlight, onClose, onBrowseCategory }) {
  if (!highlight) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={highlight.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-3xl overflow-hidden bg-white border border-[#E8E4DC] shadow-2xl"
      >
        <div className="relative aspect-[4/3] bg-white">
          <img
            src={highlight.image}
            alt={highlight.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#183254]/85 via-transparent to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center hover:bg-black/65 transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3.5 left-4 right-4 text-white">
            <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#E5B85B]">
              New Stock Arrival
            </p>
            <h3 className="text-xl font-bold leading-tight">{highlight.title}</h3>
            <p className="text-xs text-white/85">{highlight.subtitle}</p>
          </div>
        </div>

        <div className="p-4 space-y-3.5">
          <p className="text-[13.5px] leading-relaxed text-[#475569]">
            {highlight.description}
          </p>

          <ul className="space-y-1.5">
            {highlight.specs?.map((spec) => (
              <li key={spec} className="flex items-center gap-2 text-xs font-semibold text-[#1E3A5F]">
                <CheckCircle2 className="w-4 h-4 text-[#219653] shrink-0" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              onClose();
              onBrowseCategory(highlight.categoryId);
            }}
            className="w-full rounded-xl bg-[#1E3A5F] hover:bg-[#152B47] text-white font-bold text-sm py-3 transition active:scale-[0.98]"
          >
            View Wholesale Lots →
          </button>
        </div>
      </div>
    </div>
  );
}

export default HighlightsModal;
