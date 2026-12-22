import React, { createContext, useContext, useState, useEffect } from 'react';

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  subtotal: number;
  discount: number;
  promoCode?: string;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    country: string;
    zip: string;
  };
  status: 'Order Placed' | 'Processing' | 'Shipped' | 'Delivered';
  placedAt: string;
  estimatedDelivery: string;
}

interface OrderContextType {
  orders: Order[];
  placeOrder: (items: OrderItem[], total: number, subtotal: number, discount: number, promoCode: string | undefined, address: Order['shippingAddress']) => Order;
  getOrder: (id: string) => Order | undefined;
  updateOrderStatus: (id: string, status: Order['status']) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('yalla30_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('yalla30_orders', JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (
    items: OrderItem[],
    total: number,
    subtotal: number,
    discount: number,
    promoCode: string | undefined,
    address: Order['shippingAddress']
  ): Order => {
    const now = new Date();
    const delivery = new Date(now);
    delivery.setDate(delivery.getDate() + 7);

    const newOrder: Order = {
      id: `YL${Date.now().toString().slice(-8)}`,
      items,
      total,
      subtotal,
      discount,
      promoCode,
      shippingAddress: address,
      status: 'Order Placed',
      placedAt: now.toISOString(),
      estimatedDelivery: delivery.toISOString(),
    };

    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const getOrder = (id: string) => orders.find(o => o.id === id);

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder, getOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
}
