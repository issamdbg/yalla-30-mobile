import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../../lib/firebase';
import { collection, onSnapshot, query, limit } from 'firebase/firestore';
import type { City } from '../../data/cities';
import { MapPin, ArrowRight } from 'lucide-react';

export function FeaturedCities() {
  const [featuredCities, setFeaturedCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!db) { setLoading(false); return; }
    const q = query(collection(db, 'cities'), limit(3));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setFeaturedCities(snapshot.docs.map(doc => ({ ...doc.data() } as City)));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return null;

  return (
    <section
      className="py-12 relative overflow-hidden"
      style={{ background: '#080A0F' }}
    >

      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: 'rgba(193,39,45,0.05)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(212,175,55,0.04)' }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-8">
          <div className="max-w-xl">
            <div className="section-label mb-6">Destinations</div>
            <h2
              className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-5"
              style={{ fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.05 }}
            >
              Discover Our{' '}
              <span className="text-glow-red" style={{ color: '#C1272D' }}>Host Cities</span>
            </h2>
            <p
              className="text-base leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Inter', sans-serif" }}
            >
              From the bustling souks of Marrakech to the modern coastline of Tangier, explore the six spectacular cities hosting the 2030 World Cup.
            </p>
          </div>

          <Link
            to="/tourism"
            className="inline-flex items-center gap-3 text-sm font-semibold transition-all duration-200 group flex-shrink-0"
            style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'Inter', sans-serif" }}
          >
            View All Cities
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-105"
              style={{
                background: 'rgba(193,39,45,0.12)',
                border: '1px solid rgba(193,39,45,0.3)',
                color: '#C1272D',
              }}
            >
              <ArrowRight size={14} />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCities.map((city, idx) => (
            <div
              key={city.id}
              className="group relative overflow-hidden cursor-pointer transition-all duration-500"
              style={{
                borderRadius: '24px',
                height: '440px',
                border: '1px solid rgba(255,255,255,0.06)',
                animationDelay: `${idx * 0.1}s`,
              }}
            >

              <img
                src={city.image}
                alt={city.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop';
                }}
              />

              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(to top, rgba(8,10,15,0.97) 0%, rgba(8,10,15,0.4) 55%, rgba(8,10,15,0.1) 100%)',
                }}
              />

              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
              />

              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div
                  className="transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0"
                >
                  <div
                    className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-widest"
                    style={{ color: '#D4AF37', fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    <MapPin size={11} />
                    {city.subtitle}
                  </div>
                  <h3
                    className="text-3xl font-bold text-white mb-4 tracking-tight"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {city.name}
                  </h3>

                  <p
                    className="text-sm mb-5 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75"
                    style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'Inter', sans-serif" }}
                  >
                    {city.description}
                  </p>

                  <div className="flex gap-2 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {city.highlights.slice(0, 2).map((h, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: 'rgba(255,255,255,0.7)',
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/tourism"
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
                    style={{ color: 'rgba(255,255,255,0.7)', fontFamily: "'Inter', sans-serif" }}
                  >
                    Explore City
                    <ArrowRight size={14} style={{ color: '#C1272D' }} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
