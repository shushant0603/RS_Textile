import { Calendar, MessageCircle, Package, Trash2 } from 'lucide-react';
import { buildWhatsAppOrderUrl, formatINR } from '../utils/format';

function OrdersScreen({ orders, onDeleteOrder, onBrowseCatalog }) {
  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-md border-b border-[#E8E4DC] px-4 py-3.5">
        <h1 className="text-[18px] font-bold text-[#1A1D20]">My Orders &amp; Inquiries</h1>
        <p className="text-[11.5px] text-[#64748B]">
          Saved wholesale WhatsApp inquiries for quick reorder
        </p>
      </header>

      <div className="px-4 pt-4 space-y-3">
        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E8E4DC] p-6 text-center">
            <p className="text-sm font-bold text-[#1A1D20]">No orders sent yet</p>
            <p className="mt-1 text-xs text-[#64748B]">
              Add wholesale fabric lots to your Inquiry Bag and send your bill on WhatsApp.
            </p>
            <button
              type="button"
              onClick={onBrowseCatalog}
              className="mt-4 rounded-xl bg-[#1E3A5F] text-white text-xs font-bold px-5 py-2.5 shadow-xs transition"
            >
              Browse Catalog →
            </button>
          </div>
        ) : (
          orders.map((order) => (
            <article
              key={order.id}
              className="bg-white rounded-2xl border border-[#E8E4DC] p-4 shadow-[0_3px_12px_rgba(24,50,84,0.04)] space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-full bg-[#EDF7F1] px-2 py-0.5 text-[10px] font-bold text-[#219653] mb-1">
                    Sent on WhatsApp
                  </span>
                  <h3 className="text-[14.5px] font-bold text-[#1A1D20]">
                    {order.buyer?.shopName || 'Wholesale Order Inquiry'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteOrder(order.id)}
                  aria-label="Delete order"
                  className="p-1.5 rounded-lg text-[#94A3B8] hover:bg-[#FEE2E2] hover:text-[#DC2626] transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#1E3A5F]" />
                  {new Date(order.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Package className="w-3.5 h-3.5 text-[#1E3A5F]" />
                  {order.totals?.totalLots || 0} lots ({order.cartEntries?.length || 0} designs)
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#F1EDE5]">
                <div>
                  <p className="text-[10.5px] text-[#64748B]">Estimated Total (incl. GST)</p>
                  <p className="text-[15.5px] font-extrabold text-[#1E3A5F]">
                    {formatINR(order.totals?.estimatedTotal || 0)}
                  </p>
                </div>

                <a
                  href={buildWhatsAppOrderUrl(order)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#219653] hover:bg-[#1B7E45] text-white text-xs font-bold px-3.5 py-2 shadow-xs transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>Reorder</span>
                </a>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

export default OrdersScreen;
