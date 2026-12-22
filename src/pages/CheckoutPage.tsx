import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Tag, X, ChevronRight, Lock, CreditCard, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { auth } from '../lib/firebase';

const PROMO_RATES: Record<string, number> = {
  YALLA2030: 0.15,
  MOROCCO: 0.10,
};

const STEPS = ['Shipping', 'Payment', 'Review'];

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, totalPrice, promoCode, discount, discountedTotal, applyPromo, removePromo, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const [step, setStep] = useState(0);
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const [shipping, setShipping] = useState({
    name: auth?.currentUser?.displayName || '',
    address: '',
    city: '',
    country: '',
    zip: '',
  });

  const [payment, setPayment] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: '',
  });

  const discountAmount = totalPrice * discount;
  const finalTotal = discount > 0 ? discountedTotal : totalPrice;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-5">
        <ShoppingBag size={56} className="text-white/10 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Add some products before checking out.</p>
        <button onClick={() => navigate('/store')} className="btn-primary">Browse Store</button>
      </div>
    );
  }

  const handleApplyPromo = () => {
    if (!promoInput.trim()) return;
    const success = applyPromo(promoInput.trim());
    if (success) {
      setPromoSuccess(`Code applied! ${(PROMO_RATES[promoInput.trim().toUpperCase()] * 100)}% off`);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code');
      setPromoSuccess('');
    }
  };

  const handlePlaceOrder = () => {
    const order = placeOrder(
      cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
        size: item.size,
      })),
      finalTotal,
      totalPrice,
      discountAmount,
      promoCode || undefined,
      shipping
    );
    clearCart();
    navigate(`/order-confirmation/${order.id}`);
  };

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-morocco-red/50 focus:border-morocco-red/50 transition-all text-sm font-medium";

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      <div className="absolute top-[5%] left-[15%] w-[400px] h-[400px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(193,39,45,0.05)' }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 relative z-10">
        <div className="flex items-center gap-3 mb-10">
          <Lock size={16} className="text-morocco-red" />
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Secure Checkout</span>
        </div>

        <div className="flex items-center gap-2 mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 ${i <= step ? 'text-white' : 'text-gray-600'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  i < step ? 'bg-green-500 text-white' : i === step ? 'bg-morocco-red text-white' : 'bg-white/5 text-gray-500'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className="text-sm font-semibold hidden sm:block">{s}</span>
              </div>
              {i < STEPS.length - 1 && <ChevronRight size={14} className="text-white/20 mx-1" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 0 && (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <MapPin size={18} className="text-morocco-red" />
                  <h2 className="text-xl font-bold text-white">Shipping Address</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
                    <input className={inputClass} placeholder="Your full name" value={shipping.name} onChange={e => setShipping({ ...shipping, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Street Address</label>
                    <input className={inputClass} placeholder="123 Main Street, Apt 4B" value={shipping.address} onChange={e => setShipping({ ...shipping, address: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">City</label>
                      <input className={inputClass} placeholder="Casablanca" value={shipping.city} onChange={e => setShipping({ ...shipping, city: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">ZIP Code</label>
                      <input className={inputClass} placeholder="20000" value={shipping.zip} onChange={e => setShipping({ ...shipping, zip: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Country</label>
                    <input className={inputClass} placeholder="Morocco" value={shipping.country} onChange={e => setShipping({ ...shipping, country: e.target.value })} />
                  </div>
                </div>
                <button
                  onClick={() => setStep(1)}
                  disabled={!shipping.name || !shipping.address || !shipping.city || !shipping.country || !shipping.zip}
                  className="btn-primary w-full justify-center mt-8 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
                >
                  Continue to Payment
                  <ChevronRight size={16} />
                </button>
              </div>
            )}

            {step === 1 && (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard size={18} className="text-morocco-red" />
                  <h2 className="text-xl font-bold text-white">Payment Details</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Name on Card</label>
                    <input className={inputClass} placeholder="John Doe" value={payment.cardName} onChange={e => setPayment({ ...payment, cardName: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Card Number</label>
                    <input
                      className={inputClass}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      value={payment.cardNumber}
                      onChange={e => {
                        const val = e.target.value.replace(/\D/g, '').slice(0, 16);
                        setPayment({ ...payment, cardNumber: val.replace(/(.{4})/g, '$1 ').trim() });
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Expiry Date</label>
                      <input className={inputClass} placeholder="MM/YY" maxLength={5} value={payment.expiry} onChange={e => {
                        const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                        setPayment({ ...payment, expiry: val.length > 2 ? `${val.slice(0,2)}/${val.slice(2)}` : val });
                      }} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">CVV</label>
                      <input className={inputClass} placeholder="•••" maxLength={4} type="password" value={payment.cvv} onChange={e => setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })} />
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-8">
                  <button onClick={() => setStep(0)} className="btn-ghost flex-1 justify-center">Back</button>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!payment.cardName || payment.cardNumber.length < 19 || payment.expiry.length < 5 || payment.cvv.length < 3}
                    className="btn-primary flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
                  >
                    Review Order
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                <h2 className="text-xl font-bold text-white mb-6">Confirm Your Order</h2>
                <div className="space-y-3 mb-6">
                  {cart.map(item => (
                    <div key={`${item.id}-${item.size}`} className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-black/20 rounded-xl overflow-hidden flex-shrink-0 border border-white/5">
                        <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1.5" />
                      </div>
                      <div className="flex-grow">
                        <p className="text-sm font-bold text-white">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}{item.size ? ` · Size: ${item.size}` : ''}</p>
                      </div>
                      <span className="text-sm font-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-white/5 text-sm space-y-1 mb-6">
                  <div className="flex justify-between text-gray-400"><span>Shipping to</span><span className="text-white">{shipping.city}, {shipping.country}</span></div>
                  <div className="flex justify-between text-gray-400"><span>Payment</span><span className="text-white">•••• •••• •••• {payment.cardNumber.slice(-4)}</span></div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-ghost flex-1 justify-center">Back</button>
                  <button onClick={handlePlaceOrder} className="btn-primary flex-1 justify-center">Place Order</button>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
              <h3 className="font-bold text-white mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto no-scrollbar">
                {cart.map(item => (
                  <div key={`${item.id}-${item.size}`} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-black/20 rounded-xl flex-shrink-0 border border-white/5 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="text-xs font-bold text-white truncate">{item.name}</p>
                      {item.size && <p className="text-[10px] text-gray-500">Size: {item.size}</p>}
                    </div>
                    <span className="text-xs font-bold text-white flex-shrink-0">×{item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/5 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-400"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
                {discount > 0 && <div className="flex justify-between text-sm text-green-400"><span>Discount ({(discount * 100).toFixed(0)}%)</span><span>-${discountAmount.toFixed(2)}</span></div>}
                <div className="flex justify-between text-sm text-gray-400"><span>Shipping</span><span className="text-green-400 font-bold text-[10px] uppercase tracking-widest">Free</span></div>
                <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/5">
                  <span>Total</span>
                  <span className="gold-text-gradient text-lg">${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Tag size={14} className="text-morocco-gold" />
                <h3 className="text-sm font-bold text-white">Promo Code</h3>
              </div>
              {promoCode ? (
                <div className="flex items-center justify-between bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3">
                  <div>
                    <p className="text-xs font-bold text-green-400 uppercase tracking-widest">{promoCode}</p>
                    <p className="text-[11px] text-green-300">{(discount * 100).toFixed(0)}% discount applied</p>
                  </div>
                  <button onClick={() => { removePromo(); setPromoSuccess(''); }} className="text-gray-500 hover:text-red-400 transition-colors">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl py-2.5 px-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-morocco-red/50 transition-all"
                    placeholder="Enter code..."
                    value={promoInput}
                    onChange={e => { setPromoInput(e.target.value.toUpperCase()); setPromoError(''); }}
                    onKeyDown={e => e.key === 'Enter' && handleApplyPromo()}
                  />
                  <button onClick={handleApplyPromo} className="bg-white/10 hover:bg-white/15 text-white text-xs font-bold px-3 rounded-xl transition-colors">
                    Apply
                  </button>
                </div>
              )}
              {promoError && <p className="text-red-400 text-xs mt-2">{promoError}</p>}
              {promoSuccess && !promoCode && <p className="text-green-400 text-xs mt-2">{promoSuccess}</p>}
              <p className="text-[10px] text-gray-600 mt-2">Try: YALLA2030 (15%) or MOROCCO (10%)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
