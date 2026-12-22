import { BookOpen, Home, ShoppingBag, ShoppingCart } from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'catalog', label: 'Catalog', Icon: BookOpen },
  { id: 'bag', label: 'Inquiry Bag', Icon: ShoppingBag },
  { id: 'orders', label: 'My Orders', Icon: ShoppingCart },
];

function BottomNav({ activeTab, onChangeTab, bagCount, ordersCount }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-40 bg-white/95 backdrop-blur-md border-t border-[#E8E4DC] shadow-[0_-6px_22px_rgba(24,50,84,0.08)] px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-4 gap-1">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          const badge = id === 'bag' ? bagCount : id === 'orders' ? ordersCount : 0;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1 rounded-xl transition ${
                isActive ? 'text-[#1E3A5F]' : 'text-[#64748B] hover:text-[#1A1D20]'
              }`}
            >
              {isActive && (
                <span className="absolute -top-2 w-8 h-0.5 rounded-full bg-[#1E3A5F]" />
              )}
              <span className="relative">
                <Icon className="w-[21px] h-[21px]" strokeWidth={isActive ? 2.4 : 1.8} />
                {badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#219653] text-white text-[9.5px] font-bold flex items-center justify-center ring-2 ring-white">
                    {badge}
                  </span>
                )}
              </span>
              <span className={`text-[11px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
