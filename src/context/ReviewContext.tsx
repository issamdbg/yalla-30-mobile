import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Review } from '../types/reviews';

interface ReviewContextValue {
  getReviews: (productId: string) => Review[];
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
  hasReviewed: (productId: string) => boolean;
}

const ReviewContext = createContext<ReviewContextValue | null>(null);

const STORAGE_KEY = 'yalla30_reviews';

function loadFromStorage(): Review[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function ReviewProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>(loadFromStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const getReviews = (productId: string) =>
    reviews.filter(r => r.productId === productId);

  const addReview = (review: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...review,
      id: `review-${Date.now()}`,
      date: new Date().toISOString(),
    };
    setReviews(prev => [newReview, ...prev]);
  };

  const hasReviewed = (productId: string) =>
    reviews.some(r => r.productId === productId);

  return (
    <ReviewContext.Provider value={{ getReviews, addReview, hasReviewed }}>
      {children}
    </ReviewContext.Provider>
  );
}

export function useReviews() {
  const ctx = useContext(ReviewContext);
  if (!ctx) throw new Error('useReviews must be used within ReviewProvider');
  return ctx;
}
