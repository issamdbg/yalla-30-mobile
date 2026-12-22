import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, ShoppingBag } from 'lucide-react';
import { useOrders } from '../context/OrderContext';

export function OrderConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  const { getOrder } = useOrders();
  const order = getOrder(id || '');

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-5">
        <ShoppingBag size={56} className="text-white/10 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Order not found</h2>
        <Link to="/store" className="btn-primary mt-4">Back to Store</Link>
      </div>
    );
  }

  const estimatedDate = new Date(order.estimatedDelivery).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });

  return (
    <div className="min-h-screen flex items-center justify-center px-5 relative overflow-hidden">
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] rounded-full blur-[200px] pointer-events-none" style={{ background: 'rgba(34,197,94,0.06)' }} />
      <div className="absolute bottom-[20%] right-[20%] w-[300px] h-[300px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(212,175,55,0.05)' }} />

      <div className="w-full max-w-xl relative z-10">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-500" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Order <span className="gold-text-gradient">Confirmed!</span>
          </h1>
          <p className="text-gray-400">Thank you for your purchase. Your order is being processed.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-4">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/5">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-0.5">Order ID</p>
              <p className="text-white font-bold font-mono">{order.id}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-0.5">Total</p>
              <p className="text-lg font-bold gold-text-gradient">${order.total.toFixed(2)}</p>
            </div>
          </div>

          <div className="space-y-3 mb-4">
            {order.items.map(item => (
              <div key={`${item.id}-${item.size}`} className="flex items-center gap-3">
                <div className="w-12 h-12 bg-black/20 rounded-xl border border-white/5 overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1.5" />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-bold text-white truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">×{item.quantity}{item.size ? ` · ${item.size}` : ''}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white/[0.03] rounded-2xl p-4 flex items-center gap-3">
            <Package size={18} className="text-morocco-gold flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-white">Estimated Delivery</p>
              <p className="text-xs text-gray-400">{estimatedDate}</p>
              <p className="text-xs text-gray-500">to {order.shippingAddress.city}, {order.shippingAddress.country}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Link to={`/orders/${order.id}`} className="btn-primary justify-center">
            Track Order
            <ArrowRight size={14} />
          </Link>
          <Link to="/store" className="btn-ghost justify-center">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
