import { useState } from 'react';
import { useOrders } from '../../context/OrderContext';
import type { Order } from '../../context/OrderContext';
import { Search, ChevronDown } from 'lucide-react';

export function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useOrders();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(search.toLowerCase()) || o.shippingAddress.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statuses: Order['status'][] = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Orders Management</h1>
          <p className="text-gray-400">View and update customer orders</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search ID or Name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-morocco-red/50 w-full sm:w-64"
            />
          </div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-sm text-white focus:outline-none focus:border-morocco-red/50 appearance-none pr-10"
          >
            <option value="All">All Statuses</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="text-xs text-gray-500 uppercase tracking-widest border-b border-white/5 bg-white/[0.02]">
              <tr>
                <th className="px-6 py-4 font-bold">Order ID</th>
                <th className="px-6 py-4 font-bold">Date & Time</th>
                <th className="px-6 py-4 font-bold">Customer Details</th>
                <th className="px-6 py-4 font-bold">Items</th>
                <th className="px-6 py-4 font-bold">Total</th>
                <th className="px-6 py-4 font-bold">Status Update</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => (
                <tr key={order.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-5 font-mono font-bold text-white">#{order.id}</td>
                  <td className="px-6 py-5">
                    <p className="text-white">{new Date(order.placedAt).toLocaleDateString()}</p>
                    <p className="text-xs text-gray-500">{new Date(order.placedAt).toLocaleTimeString()}</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-white font-medium">{order.shippingAddress.name}</p>
                    <p className="text-xs text-gray-500">{order.shippingAddress.city}, {order.shippingAddress.country}</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-white">{order.items.length} items</p>
                    <p className="text-[10px] text-gray-500">{order.items.map(i => i.name).join(', ').substring(0, 30)}...</p>
                  </td>
                  <td className="px-6 py-5 text-white font-bold">${order.total.toFixed(2)}</td>
                  <td className="px-6 py-5">
                    <div className="relative inline-block w-40">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                        className={`w-full appearance-none px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer outline-none border focus:ring-2 focus:ring-opacity-50 transition-all ${
                          order.status === 'Delivered' ? 'bg-green-500/10 text-green-400 border-green-500/20 focus:ring-green-500' :
                          order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 focus:ring-blue-500' :
                          order.status === 'Processing' ? 'bg-yellow-400/10 text-yellow-400 border-yellow-400/20 focus:ring-yellow-400' :
                          'bg-morocco-red/10 text-morocco-red border-morocco-red/20 focus:ring-morocco-red'
                        }`}
                      >
                        {statuses.map(s => <option key={s} value={s} className="bg-bg-deep text-white">{s}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" />
                    </div>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    No orders found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
