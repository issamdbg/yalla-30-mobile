import { useOrders } from '../../context/OrderContext';
import { products } from '../../data/products';
import { DollarSign, ShoppingBag, PackageOpen, Users, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AdminDashboardPage() {
  const { orders } = useOrders();

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const activeUsers = 12; 

  const STATS = [
    { label: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, icon: DollarSign, trend: '+14.5%', color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Total Orders', value: orders.length.toString(), icon: ShoppingBag, trend: '+5.2%', color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Total Products', value: products.length.toString(), icon: PackageOpen, trend: '0%', color: 'text-morocco-gold', bg: 'bg-morocco-gold/10' },
    { label: 'Active Users', value: activeUsers.toString(), icon: Users, trend: '+1.2%', color: 'text-purple-400', bg: 'bg-purple-400/10' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Dashboard Overview</h1>
        <p className="text-gray-400">Welcome to the Yalla 30 Store Admin Portal</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden group">
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg}`}>
                  <Icon size={24} className={stat.color} />
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-lg">
                  <ArrowUpRight size={12} />
                  {stat.trend}
                </div>
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{stat.value}</h3>
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">{stat.label}</p>
              </div>
              <div className={`absolute -bottom-6 -right-6 w-32 h-32 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity ${stat.bg}`} />
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Recent Orders</h2>
            <Link to="/admin/orders" className="text-sm font-bold text-morocco-gold hover:text-white transition-colors">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-300">
              <thead className="text-xs text-gray-500 uppercase tracking-widest border-b border-white/5 bg-white/[0.02]">
                <tr>
                  <th className="px-4 py-3 font-bold">Order ID</th>
                  <th className="px-4 py-3 font-bold">Date</th>
                  <th className="px-4 py-3 font-bold">Customer</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                  <th className="px-4 py-3 font-bold text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map(order => (
                  <tr key={order.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-4 font-mono font-bold text-white">#{order.id}</td>
                    <td className="px-4 py-4">{new Date(order.placedAt).toLocaleDateString()}</td>
                    <td className="px-4 py-4 text-white font-medium">{order.shippingAddress.name}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${
                        order.status === 'Delivered' ? 'bg-green-500/10 text-green-400' :
                        order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-400' :
                        order.status === 'Processing' ? 'bg-yellow-400/10 text-yellow-400' :
                        'bg-morocco-red/10 text-morocco-red'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right font-bold text-white">${order.total.toFixed(2)}</td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500">No orders placed yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
          <h2 className="text-lg font-bold text-white mb-6">Top Products</h2>
          <div className="space-y-4">
            {products.slice(0, 5).map((product, i) => (
              <div key={product.id} className="flex items-center gap-4 group">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold text-gray-400">
                  {i + 1}
                </div>
                <div className="w-12 h-12 bg-black/20 rounded-xl p-1.5 border border-white/5 group-hover:border-white/20 transition-colors">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-bold text-white truncate">{product.name}</p>
                  <p className="text-xs text-gray-500">${product.price}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/admin/products" className="block w-full text-center mt-6 text-sm font-bold text-morocco-gold hover:text-white transition-colors">
            Manage Products
          </Link>
        </div>
      </div>
    </div>
  );
}
