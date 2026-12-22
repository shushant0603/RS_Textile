import { Bell, Download, X } from 'lucide-react';

function Navbar({ showInstall, onInstall, onDismissInstall, showNotifications, onToggleNotifications }) {
  return (
    <header className="sticky top-0 z-30 bg-[#183254] text-white shadow-sm">
      <div className="px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/icons/icon-192.png"
            alt="RS Textile"
            className="w-10 h-10 rounded-xl border border-[#C28E36]/60 object-cover shrink-0"
          />
          <div className="min-w-0 leading-tight">
            <h1 className="text-[17px] font-bold tracking-tight text-white truncate">
              RS Textile
            </h1>
            <p className="text-[11.5px] font-medium text-[#CBD5E1] truncate">
              Surat Hub • India
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleNotifications}
          aria-label="New stock alerts"
          className="relative w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition active:scale-95 shrink-0"
        >
          <Bell className="w-[18px] h-[18px]" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#E5A93C] ring-2 ring-[#183254]" />
        </button>
      </div>

      {/* Gold accent line like mockup */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#C28E36]/60 via-[#E5B85B] to-[#C28E36]/60" />

      {showInstall && (
        <div className="bg-[#FFF8EA] border-b border-[#E8D5AC] px-4 py-2 flex items-center justify-between gap-2 text-[#1A1D20]">
          <div className="flex items-center gap-2 min-w-0">
            <Download className="w-4 h-4 text-[#1E3A5F] shrink-0" />
            <p className="text-xs font-semibold text-[#1E3A5F] truncate">
              Install Catalog App for offline access
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onInstall}
              className="rounded-full bg-[#1E3A5F] px-3 py-1 text-[11px] font-bold text-white active:scale-95 transition"
            >
              Install
            </button>
            <button
              type="button"
              onClick={onDismissInstall}
              aria-label="Dismiss install banner"
              className="p-1 text-[#64748B] hover:text-[#1A1D20]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {showNotifications && (
        <div className="bg-white border-b border-[#E8E4DC] px-4 py-3 text-xs text-[#1A1D20] space-y-1">
          <p className="font-bold text-[#1E3A5F]">Fresh Mill Dispatch Alert</p>
          <p className="text-[#64748B]">
            New yarn-dyed checks (#SV-501) and executive TR suiting (#SV-612) lots are now in stock with 4% extra bulk discount on 3+ lots.
          </p>
        </div>
      )}
    </header>
  );
}

export default Navbar;
