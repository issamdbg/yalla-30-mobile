import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Heart, Plus, Check, Star, ShoppingBag, ChevronRight, MessageSquare } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useReviews } from '../context/ReviewContext';
import { ReviewModal } from '../components/ui/ReviewModal';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { getReviews, hasReviewed } = useReviews();
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-5">
        <ShoppingBag size={56} className="text-white/10 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Product not found</h2>
        <Link to="/store" className="btn-primary mt-4">Back to Store</Link>
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wishlisted = isWishlisted(product.id);
  const reviews = getReviews(product.id);
  const alreadyReviewed = hasReviewed(product.id);
  const avgRating = reviews.length > 0
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : product.rating;
  const ratingCounts = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
  }));

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen pb-20 overflow-hidden relative">
      <Helmet>
        <title>{product.name} | Yalla 30 Official Store</title>
        <meta name="description" content={`Buy the ${product.name} — ${product.description.slice(0, 120)}...`} />
        <meta property="og:title" content={`${product.name} | Yalla 30`} />
        <meta property="og:description" content={product.description.slice(0, 160)} />
        <meta property="og:image" content={product.image} />
      </Helmet>
      <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(193,39,45,0.06)' }} />
      <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(212,175,55,0.04)' }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 relative z-10">
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-8">
          <Link to="/store" className="hover:text-white transition-colors">Store</Link>
          <ChevronRight size={12} />
          <span className="text-gray-400">{product.category}</span>
          <ChevronRight size={12} />
          <span className="text-white truncate max-w-[200px]">{product.name}</span>
        </nav>

        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="relative bg-white/5 rounded-3xl border border-white/10 overflow-hidden flex items-center justify-center p-12 group" style={{ minHeight: '340px', maxHeight: '420px' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent" />
            <img
              src={product.image}
              alt={product.name}
              className="w-auto h-auto max-w-[260px] max-h-[260px] object-contain group-hover:scale-105 transition-transform duration-500 relative z-10"
            />
            <button
              onClick={() => toggleWishlist(product)}
              className={`absolute top-5 right-5 w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 z-20 ${
                wishlisted
                  ? 'bg-morocco-red text-white shadow-lg shadow-morocco-red/30'
                  : 'bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white'
              }`}
            >
              <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
            <div className="absolute top-5 left-5 z-20">
              <span className="bg-morocco-red/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {product.category}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < Math.floor(product.rating) ? 'text-morocco-gold' : 'text-white/10'}
                  fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                />
              ))}
              <span className="text-xs text-gray-400 ml-1">{product.rating} / 5.0</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {product.name}
            </h1>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">{product.description}</p>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-4xl font-bold text-white">${product.price}</span>
              {product.stock < 20 && (
                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">Only {product.stock} left</span>
              )}
            </div>

            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${sizeError ? 'text-red-400' : 'text-gray-400'}`}>
                  {sizeError ? 'Please select a size' : 'Select Size'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setSizeError(false); }}
                      className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                        selectedSize === size
                          ? 'bg-morocco-red text-white shadow-lg shadow-morocco-red/30'
                          : sizeError
                          ? 'bg-red-500/10 border border-red-500/30 text-gray-400'
                          : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-sm transition-all duration-300 ${
                  added
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                    : 'btn-primary'
                }`}
              >
                {added ? <><Check size={18} /> Added to Cart</> : <><Plus size={18} /> Add to Cart</>}
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`w-14 h-14 flex items-center justify-center rounded-2xl border transition-all duration-200 ${
                  wishlisted
                    ? 'bg-morocco-red/20 border-morocco-red/50 text-morocco-red'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-3 gap-4">
              {[
                { label: 'Free Shipping', sub: 'On all orders' },
                { label: 'Easy Returns', sub: '30-day policy' },
                { label: 'Authentic', sub: 'Officially licensed' },
              ].map(item => (
                <div key={item.label} className="text-center">
                  <p className="text-xs font-bold text-white">{item.label}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              You Might Also <span className="gold-text-gradient">Like</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(related => (
                <Link
                  key={related.id}
                  to={`/store/product/${related.id}`}
                  className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 hover:-translate-y-1 hover:border-white/20 transition-all duration-300"
                >
                  <div className="h-48 bg-black/20 flex items-center justify-center p-6 overflow-hidden">
                    <img
                      src={related.image}
                      alt={related.name}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="text-sm font-bold text-white group-hover:text-morocco-red transition-colors line-clamp-1">{related.name}</h4>
                    <p className="text-morocco-gold font-bold text-sm mt-1">${related.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 mb-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[10px] font-black text-morocco-red uppercase tracking-[0.2em] mb-1">Community</p>
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Customer <span className="gold-text-gradient">Reviews</span>
              </h2>
            </div>
            {!alreadyReviewed && (
              <button
                onClick={() => setShowReviewModal(true)}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm transition-all hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #C1272D, #a01f24)',
                  boxShadow: '0 8px 20px rgba(193,39,45,0.25)',
                  color: 'white',
                }}
              >
                <MessageSquare size={15} />
                Write a Review
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 p-6 rounded-3xl border border-white/10" style={{ background: 'rgba(255,255,255,0.03)' }}>
            <div className="flex flex-col items-center justify-center">
              <span className="text-6xl font-bold text-white mb-2">{avgRating.toFixed(1)}</span>
              <div className="flex gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} className={i < Math.round(avgRating) ? 'text-morocco-gold' : 'text-white/10'} fill={i < Math.round(avgRating) ? 'currentColor' : 'none'} />
                ))}
              </div>
              <p className="text-xs text-gray-500">{reviews.length > 0 ? `${reviews.length} review${reviews.length > 1 ? 's' : ''}` : 'No reviews yet'}</p>
            </div>
            <div className="space-y-2">
              {ratingCounts.map(({ star, count }) => (
                <div key={star} className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-3">{star}</span>
                  <Star size={10} className="text-morocco-gold" fill="currentColor" />
                  <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: reviews.length > 0 ? `${(count / reviews.length) * 100}%` : '0%',
                        background: 'linear-gradient(90deg, #D4AF37, #C1272D)',
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-600 w-4">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map(review => (
                <div key={review.id} className="p-5 rounded-2xl border border-white/10" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm font-bold text-white">{review.userName}</p>
                      <p className="text-xs text-gray-600">{new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={13} className={i < review.rating ? 'text-morocco-gold' : 'text-white/10'} fill={i < review.rating ? 'currentColor' : 'none'} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 rounded-3xl border border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <MessageSquare size={36} className="mx-auto text-white/10 mb-3" />
              <p className="text-sm font-bold text-gray-600">No reviews yet. Be the first!</p>
            </div>
          )}
        </div>
      </div>

      {showReviewModal && (
        <ReviewModal
          productId={product.id}
          productName={product.name}
          onClose={() => setShowReviewModal(false)}
        />
      )}
    </div>
  );
}
