import { Search, SlidersHorizontal, Plus, ShoppingBag, Check, Heart } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export function StorePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedItem, setAddedItem] = useState<string | null>(null);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const categories = ['All', 'Jerseys', 'Souvenirs', 'Accessories'];

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: any) => {
    if (product.sizes && product.sizes.length > 0) {
      return;
    }
    addToCart(product);
    setAddedItem(product.id);
    setTimeout(() => setAddedItem(null), 2000);
  };

  return (
    <div className="min-h-screen pb-20 overflow-hidden relative">
      <Helmet>
        <title>Official Merchandise Store | Yalla 30 — Morocco 2030</title>
        <meta name="description" content="Shop the official Yalla 30 merchandise store. Exclusive Morocco 2030 World Cup jerseys, souvenirs, accessories, and more. Free shipping on all orders." />
        <meta property="og:title" content="Official Merchandise Store | Yalla 30" />
        <meta property="og:description" content="Exclusive Morocco 2030 World Cup jerseys, souvenirs, and accessories." />
      </Helmet>

      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(193,39,45,0.06)' }} />
      <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(212,175,55,0.04)' }} />

      <div className="pt-8 px-5 sm:px-8 lg:px-10 max-w-7xl mx-auto relative z-10">


        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{ background: 'rgba(193,39,45,0.1)', border: '1px solid rgba(193,39,45,0.2)' }}>
              <ShoppingBag size={14} className="text-morocco-red" />
              <span className="text-xs font-bold text-morocco-red uppercase tracking-widest">Merchandise</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Official <span className="gold-text-gradient">Store</span>
            </h1>
            <p className="text-gray-400 mt-3 max-w-xl text-sm md:text-base leading-relaxed">
              Gear up for Morocco 2030. Browse our exclusive collection of jerseys, memorabilia, and officially licensed World Cup products.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-morocco-red/50 focus:ring-1 focus:ring-morocco-red/50 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 mb-10 overflow-x-auto scrollbar-hide pb-2 border-b border-white/5">
          <div className="flex items-center gap-2 whitespace-nowrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-morocco-red text-white shadow-lg shadow-morocco-red/20'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-gray-300 hover:bg-white/10 transition-colors">
            <SlidersHorizontal size={16} />
            Filters
          </button>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const hasSize = product.sizes && product.sizes.length > 0;
              return (
                <div
                  key={product.id}
                  className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:border-white/20 flex flex-col"
                >

                  <div className="relative h-64 bg-black/20 flex items-center justify-center p-6 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                    <Link to={`/store/product/${product.id}`} className="w-full h-full flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain relative z-0 group-hover:scale-110 transition-transform duration-500"
                      />
                    </Link>

                    <div className="absolute top-4 left-4 z-20">
                      <span className="bg-morocco-red/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                        {product.category}
                      </span>
                    </div>
                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`absolute top-4 right-4 z-20 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
                        isWishlisted(product.id)
                          ? 'bg-morocco-red text-white'
                          : 'bg-black/40 text-gray-300 hover:bg-white/20 hover:text-white'
                      }`}
                    >
                      <Heart size={14} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div className="p-5 flex-grow flex flex-col">
                    <Link to={`/store/product/${product.id}`}>
                      <h3 className="text-white font-bold text-lg mb-1 hover:text-morocco-red transition-colors line-clamp-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-gray-400 text-xs mb-4 line-clamp-2 min-h-[2.5rem]">{product.description}</p>

                    <div className="mt-auto flex items-center justify-between">
                      <span className="text-xl font-bold text-white">${product.price}</span>
                      {hasSize ? (
                        <Link
                          to={`/store/product/${product.id}`}
                          className="text-xs font-bold text-gray-400 hover:text-white bg-white/10 hover:bg-white/15 px-3 py-2 rounded-xl transition-all"
                        >
                          Select Size
                        </Link>
                      ) : (
                        <button
                          onClick={() => handleAddToCart(product)}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all duration-300 ${
                            addedItem === product.id
                              ? 'bg-green-500 shadow-lg shadow-green-500/30'
                              : 'bg-white/10 hover:bg-morocco-red hover:shadow-lg hover:shadow-morocco-red/30'
                          }`}
                        >
                          {addedItem === product.id ? <Check size={18} /> : <Plus size={18} />}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center">
            <ShoppingBag size={48} className="mx-auto text-white/10 mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">No products found</h2>
            <p className="text-gray-500">Try adjusting your search or filters.</p>
          </div>
        )}

      </div>
    </div>
  );
}
