import { useState } from 'react';
import { Star, X, Send } from 'lucide-react';
import { useReviews } from '../../context/ReviewContext';

interface ReviewModalProps {
  productId: string;
  productName: string;
  onClose: () => void;
}

export function ReviewModal({ productId, productName, onClose }: ReviewModalProps) {
  const { addReview } = useReviews();
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [userName, setUserName] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!rating || !userName.trim() || !comment.trim()) return;
    addReview({ productId, userName: userName.trim(), rating, comment: comment.trim() });
    setSubmitted(true);
    setTimeout(onClose, 1800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-md rounded-3xl p-8 border border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-300"
        style={{ background: 'rgba(12, 15, 22, 0.98)' }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
        >
          <X size={16} />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4">
              <Star size={28} className="text-green-400 fill-current" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Review Submitted!</h3>
            <p className="text-gray-400 text-sm">Thank you for your feedback.</p>
          </div>
        ) : (
          <>
            <p className="text-[10px] font-black text-morocco-red uppercase tracking-[0.2em] mb-2">Leave a Review</p>
            <h2 className="text-lg font-bold text-white mb-6 leading-tight line-clamp-2">{productName}</h2>

            <div className="mb-6">
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-3">Your Rating</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onMouseEnter={() => setHovered(star)}
                    onMouseLeave={() => setHovered(0)}
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      size={32}
                      className={`transition-colors ${star <= (hovered || rating) ? 'text-morocco-gold' : 'text-white/10'}`}
                      fill={star <= (hovered || rating) ? 'currentColor' : 'none'}
                    />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <p className="text-xs text-gray-500 mt-2">
                  {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating]}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-widest block mb-2">Your Name</label>
              <input
                type="text"
                value={userName}
                onChange={e => setUserName(e.target.value)}
                placeholder="e.g. Ahmed B."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-morocco-red/50 focus:ring-1 focus:ring-morocco-red/20 transition-all"
              />
            </div>

            <div className="mb-6">
              <label className="text-xs text-gray-400 font-bold uppercase tracking-widest block mb-2">Your Review</label>
              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Share your experience with this product..."
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-morocco-red/50 focus:ring-1 focus:ring-morocco-red/20 transition-all resize-none"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!rating || !userName.trim() || !comment.trim()}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: rating && userName.trim() && comment.trim()
                  ? 'linear-gradient(135deg, #C1272D, #a01f24)'
                  : 'rgba(255,255,255,0.05)',
                color: 'white',
                boxShadow: rating && userName.trim() && comment.trim() ? '0 8px 24px rgba(193,39,45,0.3)' : 'none',
              }}
            >
              <Send size={16} />
              Submit Review
            </button>
          </>
        )}
      </div>
    </div>
  );
}
