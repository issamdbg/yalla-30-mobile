import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Package, Heart, ChevronRight, LogOut, ShoppingBag, Truck, CheckCircle, Clock, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { auth } from '../lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';
import { useOrders } from '../context/OrderContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useReviews } from '../context/ReviewContext';
import { ReviewModal } from '../components/ui/ReviewModal';

const TABS = [
  { id: 'info', label: 'My Info', icon: User },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
];

const STATUS_ICONS: Record<string, LucideIcon> = {
  'Order Placed': Clock,
  'Processing': Package,
  'Shipped': Truck,
  'Delivered': CheckCircle,
};

const STATUS_COLORS: Record<string, string> = {
  'Order Placed': 'text-morocco-red bg-morocco-red/10 border-morocco-red/20',
  'Processing': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  'Shipped': 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  'Delivered': 'text-green-400 bg-green-400/10 border-green-400/20',
};

export function UserProfilePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [imageError, setImageError] = useState(false);
  const [activeTab, setActiveTab] = useState('info');
  const { orders } = useOrders();
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { hasReviewed } = useReviews();
  const [reviewTarget, setReviewTarget] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      if (!currentUser) navigate('/login');
      else {
        setUser(currentUser);
        setImageError(false); // Reset error state on user change
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    navigate('/login');
  };

  if (!user) return null;

  const avatar = user.photoURL;
  const displayName = user.displayName || user.email?.split('@')[0] || 'User';

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      <div className="absolute top-[5%] left-[20%] w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(193,39,45,0.05)' }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
              {avatar && !imageError
                ? <img src={avatar} alt={displayName} className="w-full h-full object-cover" referrerPolicy="no-referrer" onError={() => setImageError(true)} />
                : <User size={28} className="text-gray-400" />
              }
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-0.5">Welcome back</p>
              <h1 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{displayName}</h1>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-400 hover:text-red-400 bg-white/5 border border-white/10 hover:border-red-400/20 transition-all">
            <LogOut size={15} />
            Sign Out
          </button>
        </div>

        <div className="flex gap-1 bg-white/5 border border-white/10 rounded-2xl p-1 mb-8 w-fit">
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === tab.id ? 'bg-morocco-red text-white shadow-lg' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'info' && (
          <div className="max-w-xl">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Display Name</label>
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm">{displayName}</div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm">{user.email}</div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Account Type</label>
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  {user.providerData[0]?.providerId === 'google.com' ? 'Google Account' : 'Email & Password'}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold text-white">{orders.length}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Total Orders</p>
                </div>
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold gold-text-gradient">{wishlist.length}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Wishlist Items</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="py-20 text-center bg-white/5 border border-white/10 rounded-3xl">
                <ShoppingBag size={48} className="mx-auto text-white/10 mb-4" />
                <h3 className="text-white font-bold mb-2">No orders yet</h3>
                <p className="text-gray-500 text-sm mb-6">Your order history will appear here.</p>
                <Link to="/store" className="btn-primary">Browse Store</Link>
              </div>
            ) : (
              orders.map(order => {
                const StatusIcon = STATUS_ICONS[order.status] || Clock;
                const placedDate = new Date(order.placedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                return (
                  <div key={order.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/[0.07] transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm font-bold text-white font-mono">#{order.id}</p>
                        <p className="text-xs text-gray-500">{placedDate} · {order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${STATUS_COLORS[order.status]}`}>
                          <StatusIcon size={11} />
                          {order.status}
                        </span>
                        <span className="text-sm font-bold text-white">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {order.items.slice(0, 4).map(item => (
                          <div key={item.id} className="w-10 h-10 bg-black/30 rounded-xl border border-white/10 overflow-hidden">
                            <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                          </div>
                        ))}
                        {order.items.length > 4 && (
                          <div className="w-10 h-10 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-[10px] font-bold text-gray-400">
                            +{order.items.length - 4}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        {order.status === 'Delivered' && order.items.some(item => !hasReviewed(item.id)) && (
                          <button 
                            onClick={() => setReviewTarget({ id: order.items[0].id, name: order.items[0].name })}
                            className="text-xs font-bold text-morocco-gold hover:text-white transition-colors"
                          >
                            Review Items
                          </button>
                        )}
                        <Link to={`/orders/${order.id}`} className="flex items-center gap-1 text-xs font-bold text-gray-400 hover:text-white transition-colors">
                          Track <ChevronRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div>
            {wishlist.length === 0 ? (
              <div className="py-20 text-center bg-white/5 border border-white/10 rounded-3xl">
                <Heart size={48} className="mx-auto text-white/10 mb-4" />
                <h3 className="text-white font-bold mb-2">No saved items</h3>
                <p className="text-gray-500 text-sm mb-6">Items you heart will appear here.</p>
                <Link to="/store" className="btn-primary">Browse Store</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {wishlist.map(product => (
                  <div key={product.id} className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <Link to={`/store/product/${product.id}`} className="relative h-52 bg-black/20 flex items-center justify-center p-6 overflow-hidden">
                      <img src={product.image} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                      <button
                        onClick={e => { e.preventDefault(); toggleWishlist(product); }}
                        className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-morocco-red text-white flex items-center justify-center"
                      >
                        <Heart size={14} fill="currentColor" />
                      </button>
                    </Link>
                    <div className="p-4 flex-grow flex flex-col">
                      <h3 className="text-sm font-bold text-white mb-1 line-clamp-1">{product.name}</h3>
                      <p className="text-morocco-gold font-bold text-sm mb-3">${product.price}</p>
                      <button
                        onClick={() => addToCart(product)}
                        className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 bg-white/10 hover:bg-morocco-red text-white text-xs font-bold rounded-xl transition-all"
                      >
                        <ShoppingBag size={13} />
                        Add to Cart
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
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
