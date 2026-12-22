import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
}

const PROMO_CODES: Record<string, number> = {
  'YALLA2030': 0.15,
  'MOROCCO': 0.10,
};

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: any, size?: string) => void;
  removeFromCart: (productId: string, size?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  promoCode: string;
  discount: number;
  discountedTotal: number;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('yalla30_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    localStorage.setItem('yalla30_cart', JSON.stringify(cart));
  }, [cart]);

  const getItemKey = (id: string, size?: string) => size ? `${id}__${size}` : id;

  const addToCart = (product: any, size?: string) => {
    setCart(prevCart => {
      const key = getItemKey(product.id, size);
      const existingItem = prevCart.find(item => getItemKey(item.id, item.size) === key);
      if (existingItem) {
        return prevCart.map(item =>
          getItemKey(item.id, item.size) === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1, size }];
    });
  };

  const removeFromCart = (productId: string, size?: string) => {
    const key = getItemKey(productId, size);
    setCart(prevCart => prevCart.filter(item => getItemKey(item.id, item.size) !== key));
  };

  const updateQuantity = (productId: string, quantity: number, size?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    const key = getItemKey(productId, size);
    setCart(prevCart =>
      prevCart.map(item =>
        getItemKey(item.id, item.size) === key ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const applyPromo = (code: string): boolean => {
    const rate = PROMO_CODES[code.toUpperCase()];
    if (rate) {
      setPromoCode(code.toUpperCase());
      setDiscount(rate);
      return true;
    }
    return false;
  };

  const removePromo = () => {
    setPromoCode('');
    setDiscount(0);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountedTotal = totalPrice * (1 - discount);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
      promoCode,
      discount,
      discountedTotal,
      applyPromo,
      removePromo,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
