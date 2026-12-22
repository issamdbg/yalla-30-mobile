import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Package, Truck, CheckCircle, Clock, ArrowLeft, ShoppingBag, Star } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import { useReviews } from '../context/ReviewContext';
import { ReviewModal } from '../components/ui/ReviewModal';

const STATUS_STEPS = [
  { key: 'Order Placed', icon: Clock, label: 'Order Placed', desc: 'Your order has been received' },
  { key: 'Processing', icon: Package, label: 'Processing', desc: 'We are preparing your items' },
  { key: 'Shipped', icon: Truck, label: 'Shipped', desc: 'Your order is on its way' },
  { key: 'Delivered', icon: CheckCircle, label: 'Delivered', desc: 'Package delivered successfully' },
];

const STATUS_ORDER = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];

export function OrderTrackingPage() {
  const { id } = useParams<{ id: string }>();
  const { getOrder } = useOrders();
  const { hasReviewed } = useReviews();
  const order = getOrder(id || '');
  const [reviewTarget, setReviewTarget] = useState<{ id: string; name: string } | null>(null);

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-5">
        <ShoppingBag size={56} className="text-white/10 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Order not found</h2>
        <p className="text-gray-500 mb-6">The order ID may be incorrect or expired.</p>
        <Link to="/profile" className="btn-primary">My Orders</Link>
      </div>
    );
  }

  const currentStep = STATUS_ORDER.indexOf(order.status);

  const placedDate = new Date(order.placedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  const estimatedDate = new Date(order.estimatedDelivery).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(193,39,45,0.05)' }} />

      <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-8 relative z-10">
        <Link to="/profile" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to My Orders
        </Link>

        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Order</p>
            <h1 className="text-2xl font-bold text-white font-mono">#{order.id}</h1>
            <p className="text-xs text-gray-500 mt-1">Placed on {placedDate}</p>
          </div>
          <div className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest ${
            order.status === 'Delivered'
              ? 'bg-green-500/10 text-green-400 border border-green-500/20'
              : order.status === 'Shipped'
              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
              : 'bg-morocco-red/10 text-morocco-red border border-morocco-red/20'
          }`}>
            {order.status}
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-6">
          <div className="relative">
            <div className="absolute top-5 left-5 right-5 h-0.5 bg-white/5" />
            <div
              className="absolute top-5 left-5 h-0.5 bg-morocco-red transition-all duration-500"
              style={{ width: `${(currentStep / (STATUS_STEPS.length - 1)) * 100}%`, maxWidth: 'calc(100% - 40px)' }}
            />

            <div className="relative flex justify-between">
              {STATUS_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isDone = index < currentStep;
                const isCurrent = index === currentStep;
                return (
                  <div key={step.key} className="flex flex-col items-center gap-3 flex-1">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 z-10 ${
                      isDone
                        ? 'bg-morocco-red border-morocco-red'
                        : isCurrent
                        ? 'bg-morocco-red/20 border-morocco-red'
                        : 'bg-bg-deep border-white/10'
                    }`}>
                      <Icon size={16} className={isDone || isCurrent ? 'text-white' : 'text-gray-600'} />
                    </div>
                    <div className="text-center">
                      <p className={`text-xs font-bold ${isCurrent || isDone ? 'text-white' : 'text-gray-600'}`}>{step.label}</p>
                      <p className="text-[10px] text-gray-600 hidden sm:block mt-0.5">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Shipping To</h3>
            <p className="text-sm font-bold text-white">{order.shippingAddress.name}</p>
            <p className="text-xs text-gray-400 mt-1">{order.shippingAddress.address}</p>
            <p className="text-xs text-gray-400">{order.shippingAddress.city}, {order.shippingAddress.zip}</p>
            <p className="text-xs text-gray-400">{order.shippingAddress.country}</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Estimated Delivery</h3>
            <p className="text-sm font-bold text-white">{estimatedDate}</p>
            <div className="mt-3 text-xs text-gray-400 space-y-1">
              <div className="flex justify-between"><span>Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Discount {order.promoCode && `(${order.promoCode})`}</span>
                  <span>-${order.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-white pt-1 border-t border-white/5">
                <span>Total Paid</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Items in this Order</h3>
          <div className="space-y-4">
            {order.items.map(item => (
              <div key={`${item.id}-${item.size}`} className="flex items-center gap-4">
                <div className="w-14 h-14 bg-black/20 rounded-xl border border-white/5 overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1.5" />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-bold text-white truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">Qty: {item.quantity}{item.size ? ` · Size: ${item.size}` : ''}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-sm font-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                  {order.status === 'Delivered' && !hasReviewed(item.id) && (
                    <button
                      onClick={() => setReviewTarget({ id: item.id, name: item.name })}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:scale-105"
                      style={{
                        background: 'rgba(212,175,55,0.1)',
                        border: '1px solid rgba(212,175,55,0.25)',
                        color: '#D4AF37',
                      }}
                    >
                      <Star size={11} fill="currentColor" />
                      Review
                    </button>
                  )}
                  {order.status === 'Delivered' && hasReviewed(item.id) && (
                    <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest">✓ Reviewed</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {reviewTarget && (
        <ReviewModal
          productId={reviewTarget.id}
          productName={reviewTarget.name}
          onClose={() => setReviewTarget(null)}
        />
      )}
    </div>
  );
}
