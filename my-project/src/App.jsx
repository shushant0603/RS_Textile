import { useEffect, useState } from 'react';
import BottomNav from './components/BottomNav';
import HighlightsModal from './components/HighlightsModal';
import ProductDetailModal from './components/ProductDetailModal';
import HomeScreen from './pages/HomeScreen';
import CatalogScreen from './pages/CatalogScreen';
import InquiryBagScreen from './pages/InquiryBagScreen';
import OrdersScreen from './pages/OrdersScreen';
import { CATALOG_PRODUCTS, CATEGORIES, HIGHLIGHTS } from './data/catalogData';
import { buildWhatsAppOrderUrl } from './utils/format';

const ORDERS_STORAGE_KEY = 'rs-textile-orders-v1';

function App() {
  const [activeTab, setActiveTab] = useState('home'); // home | catalog | bag | orders
  const [activeCategory, setActiveCategory] = useState('all');
  const [homeSearch, setHomeSearch] = useState('');
  const [catalogSearch, setCatalogSearch] = useState('');

  const [activeHighlight, setActiveHighlight] = useState(null);
  const [activeProduct, setActiveProduct] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);

  const [cart, setCart] = useState([]);
  const [buyer, setBuyer] = useState({
    shopName: 'Shyam Garments, Patna',
    contactPerson: '',
    city: 'Patna',
    gstin: '',
    transport: 'Local Transport / Truck',
    notes: '',
  });

  const [orders, setOrders] = useState(() => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [installDismissed, setInstallDismissed] = useState(false);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [isStandalone, setIsStandalone] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  });
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
      setShowInstallHelp(false);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice.catch(() => null);
      if (choice?.outcome === 'accepted') setIsStandalone(true);
      setDeferredPrompt(null);
      return;
    }
    setShowInstallHelp(true);
  };

  const addLotToCart = (product, selectedColor = '') => {
    const color = selectedColor || product.colors?.[0]?.name || '';
    const key = `${product.id}__${color}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, lots: item.lots + 1 } : item
        );
      }
      return [...prev, { key, product, selectedColor: color, lots: 1 }];
    });
    showToast(`Added 1 Lot • ${product.sku}`);
  };

  const updateProductLotFromCard = (productId, nextQty) => {
    setCart((prev) => {
      const idx = prev.findIndex((entry) => entry.product.id === productId);
      if (idx === -1) return prev;
      if (nextQty <= 0) {
        return prev.filter((entry) => entry.product.id !== productId);
      }
      const next = [...prev];
      next[idx] = { ...next[idx], lots: nextQty };
      return next;
    });
  };

  const updateCartLots = (key, nextLots) => {
    if (nextLots <= 0) {
      setCart((prev) => prev.filter((entry) => entry.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((entry) => (entry.key === key ? { ...entry, lots: nextLots } : entry))
    );
  };

  const removeCartEntry = (key) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  };

  const handleSendOrder = (totals) => {
    const orderPayload = {
      id: `sv-ord-${Date.now()}`,
      createdAt: new Date().toISOString(),
      buyer: { ...buyer },
      cartEntries: cart,
      totals,
    };
    const url = buildWhatsAppOrderUrl(orderPayload);
    setOrders((prev) => [orderPayload, ...prev]);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Inquiry saved & opened in WhatsApp');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setShowNotifications(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalLotsInBag = cart.reduce((sum, entry) => sum + entry.lots, 0);
  const activeProductQty = activeProduct
    ? cart
        .filter((entry) => entry.product.id === activeProduct.id)
        .reduce((sum, entry) => sum + entry.lots, 0)
    : 0;

  return (
    <div className="min-h-screen bg-[#E9E4DB] flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-[#F8F7F4] shadow-[0_0_50px_rgba(24,50,84,0.14)] relative">
        {activeTab === 'home' && (
          <HomeScreen
            categories={CATEGORIES}
            highlights={HIGHLIGHTS}
            products={CATALOG_PRODUCTS}
            searchQuery={homeSearch}
            onSearchChange={setHomeSearch}
            onOpenSearchCatalog={(q) => {
              setCatalogSearch(q);
              setActiveCategory('all');
              handleTabChange('catalog');
            }}
            onSelectCategory={(catId) => {
              setActiveCategory(catId);
              setCatalogSearch('');
              handleTabChange('catalog');
            }}
            onSelectHighlight={setActiveHighlight}
            onOpenProduct={setActiveProduct}
            showInstall={!isStandalone && !installDismissed}
            onInstall={handleInstallApp}
            onDismissInstall={() => setInstallDismissed(true)}
            showNotifications={showNotifications}
            onToggleNotifications={() => setShowNotifications((prev) => !prev)}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogScreen
            categories={CATEGORIES}
            products={CATALOG_PRODUCTS}
            cart={cart}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={catalogSearch}
            onSearchChange={setCatalogSearch}
            onOpenDetail={setActiveProduct}
            onAddLot={(product) => addLotToCart(product)}
            onUpdateLot={updateProductLotFromCard}
            onBack={() => handleTabChange('home')}
            onViewBag={() => handleTabChange('bag')}
          />
        )}

        {activeTab === 'bag' && (
          <InquiryBagScreen
            buyer={buyer}
            onUpdateBuyer={(patch) => setBuyer((prev) => ({ ...prev, ...patch }))}
            cart={cart}
            onUpdateCartLots={updateCartLots}
            onRemoveEntry={removeCartEntry}
            onBack={() => handleTabChange('catalog')}
            onBrowseCatalog={() => handleTabChange('catalog')}
            onSendOrder={handleSendOrder}
          />
        )}

        {activeTab === 'orders' && (
          <OrdersScreen
            orders={orders}
            onDeleteOrder={(id) =>
              setOrders((prev) => prev.filter((item) => item.id !== id))
            }
            onBrowseCatalog={() => handleTabChange('catalog')}
          />
        )}

        <BottomNav
          activeTab={activeTab}
          onChangeTab={handleTabChange}
          bagCount={totalLotsInBag}
          ordersCount={orders.length}
        />

        <HighlightsModal
          highlight={activeHighlight}
          onClose={() => setActiveHighlight(null)}
          onBrowseCategory={(catId) => {
            setActiveCategory(catId || 'all');
            handleTabChange('catalog');
          }}
        />

        {activeProduct && (
          <ProductDetailModal
            product={activeProduct}
            lotQty={activeProductQty}
            onClose={() => setActiveProduct(null)}
            onAddWithColor={addLotToCart}
          />
        )}

        {showInstallHelp && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Install RS Textile Catalog"
            onClick={() => setShowInstallHelp(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl bg-white border border-[#E8E4DC] p-5 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-bold text-[#1E3A5F]">
                  Install RS Textile Catalog
                </h3>
                <button
                  type="button"
                  onClick={() => setShowInstallHelp(false)}
                  className="w-8 h-8 rounded-full bg-[#F8F7F4] text-[#64748B] font-bold text-sm"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-2 text-[12.5px] text-[#475569] leading-relaxed">
                <p>
                  <strong className="text-[#1A1D20]">Android / Chrome:</strong> Menu (<strong>⋮</strong>) → <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </p>
                <p>
                  <strong className="text-[#1A1D20]">iPhone (Safari):</strong> Tap <strong>Share</strong> → <strong>Add to Home Screen</strong>.
                </p>
                <p>
                  <strong className="text-[#1A1D20]">Desktop Chrome/Edge:</strong> Click the install icon (<strong>⊕</strong>) in the address bar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowInstallHelp(false)}
                className="w-full rounded-xl bg-[#1E3A5F] hover:bg-[#152B47] text-white font-bold text-sm py-2.5 transition"
              >
                Got it
              </button>
            </div>
          </div>
        )}

        {toast && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#183254] text-white text-xs font-semibold px-4 py-2 shadow-lg whitespace-nowrap">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
