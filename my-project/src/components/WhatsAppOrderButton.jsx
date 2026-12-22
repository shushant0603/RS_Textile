import { MessageCircle } from 'lucide-react';

function WhatsAppOrderButton({
  onClick,
  disabled,
  label = 'Send Order on WhatsApp',
  subtitle = 'Sends complete itemized bill & quantities instantly',
}) {
  return (
    <div className="space-y-1.5">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="w-full rounded-xl bg-[#219653] hover:bg-[#1B7E45] active:scale-[0.985] disabled:opacity-50 text-white py-3.5 px-4 shadow-[0_8px_20px_rgba(33,150,83,0.28)] flex items-center justify-center gap-2.5 transition"
      >
        <MessageCircle className="w-5 h-5 fill-white text-white shrink-0" />
        <span className="text-[15px] font-bold">{label}</span>
      </button>
      {subtitle && (
        <p className="text-center text-[11px] font-medium text-[#64748B]">{subtitle}</p>
      )}
    </div>
  );
}

export default WhatsAppOrderButton;
