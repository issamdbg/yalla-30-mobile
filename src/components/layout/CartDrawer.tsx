import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { auth } from '../../lib/firebase';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart, discountedTotal, discount } = useCart();

  const handleCheckout = () => {
    const isLogged = auth?.currentUser || localStorage.getItem('yalla30_user_token');
    if (!isLogged) {
      onClose();
      navigate('/login');
      return;
    }
    onClose();
    navigate('/checkout');
  };

  const finalTotal = discount > 0 ? discountedTotal : totalPrice;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="cart-drawer-panel fixed right-0 top-0 h-full w-full sm:w-[400px] bg-bg-deep border-l border-white/10 z-[70] flex flex-col shadow-2xl"
            style={{
              background: 'rgba(8, 10, 15, 0.98)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-morocco-red" size={20} />
                <h2 className="text-xl font-bold text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Your <span className="gold-text-gradient">Panier</span>
                </h2>
                <span className="bg-white/5 px-2 py-0.5 rounded text-[10px] font-bold text-gray-400">
                  {totalItems} Items
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto no-scrollbar p-6 space-y-6">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4 group">
                    <div className="h-20 w-20 bg-black/20 rounded-2xl overflow-hidden border border-white/5 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain p-2 group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white mb-0.5 group-hover:text-morocco-red transition-colors">
                          {item.name}
                        </h4>
                        {item.size && <p className="text-[10px] text-gray-500 mb-1">Size: {item.size}</p>}
                        <p className="text-xs font-bold text-morocco-gold">${item.price}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1, item.size)}
                            className="p-1 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-xs font-bold text-white min-w-[20px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1, item.size)}
                            className="p-1 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id, item.size)}
                          className="text-gray-500 hover:text-morocco-red transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center mb-4">
                    <ShoppingBag size={24} className="text-white/10" />
                  </div>
                  <h3 className="text-white font-bold mb-2">Cart is empty</h3>
                  <p className="text-gray-500 text-sm mb-6">Looks like you haven't added anything yet.</p>
                  <button
                    onClick={onClose}
                    className="btn-primary py-2.5 px-6 text-xs"
                  >
                    Start Shopping
                  </button>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-white/[0.02] space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white font-bold">${totalPrice.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-400">Discount</span>
                    <span className="text-green-400 font-bold">-${(totalPrice * discount).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Shipping</span>
                  <span className="text-green-500 font-bold uppercase text-[10px] tracking-widest">Free</span>
                </div>
                <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                  <span className="text-lg font-bold text-white">Total</span>
                  <span className="text-2xl font-bold gold-text-gradient">${finalTotal.toFixed(2)}</span>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-4">
                  <button
                    onClick={handleCheckout}
                    className="btn-primary w-full justify-center"
                  >
                    Check Out
                  </button>
                  <button
                    onClick={clearCart}
                    className="text-[11px] font-bold text-gray-500 hover:text-white uppercase tracking-widest transition-colors"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
