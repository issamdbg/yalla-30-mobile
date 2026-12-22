import { useState, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { moroccanFoods } from '../../data/moroccanFood';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const stats = [
  { value: '12', label: 'UNESCO World Heritage Sites' },
  { value: '4', label: 'Imperial Cities' },
  { value: '350+', label: 'Days of Sunshine Yearly' },
  { value: '1200+', label: 'Years of Rich History' },
];

const cultureCards = [
  {
    id: 'culinary',
    title: 'Culinary Arts',
    description: 'From aromatic tagines to sweet mint tea, Moroccan cuisine is a feast for the senses with flavors perfected over centuries.',
    image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=800&auto=format&fit=crop',
    tags: ['Tagine', 'Couscous', 'Mint Tea'],
  },
  {
    id: 'architecture',
    title: 'Architectural Wonders',
    description: 'Marvel at intricate zellige tilework, majestic riads, and towering minarets that showcase Morocco\'s architectural brilliance.',
    image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop',
    tags: ['Zellige', 'Riads', 'Minarets'],
  },
  {
    id: 'music',
    title: 'Music & Arts',
    description: 'Experience the hypnotic rhythms of Gnawa music, the storytelling of traditional Berber songs, and vibrant Moroccan crafts.',
    image: 'https://images.unsplash.com/photo-1572635148818-ef6fd45eb394?q=80&w=800&auto=format&fit=crop',
    tags: ['Gnawa', 'Berber', 'Crafts'],
  },
];

const experiences = [
  { id: 'sahara', badge: 'Adventure', title: 'Sahara Desert Expedition', description: 'Ride camels over golden dunes, sleep under a blanket of stars in a luxury desert camp, and witness breathtaking sunrises.', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=800&auto=format&fit=crop', stars: 5 },
  { id: 'atlas', badge: 'Trekking', title: 'Atlas Mountains Adventure', description: 'Hike through Berber villages, enjoy panoramic views, and experience the warm hospitality of mountain communities.', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800&auto=format&fit=crop', stars: 5 },
  { id: 'souk', badge: 'Cultural', title: 'Marrakech Souk Experience', description: 'Navigate the labyrinthine alleys of ancient medinas with a local guide and discover handcrafted treasures.', image: 'https://images.unsplash.com/photo-1571757767119-68b8dbed8c97?q=80&w=800&auto=format&fit=crop', stars: 5 },
  { id: 'hammam', badge: 'Wellness', title: 'Luxury Hammam Ritual', description: 'Indulge in a centuries-old cleansing ritual combining steam, exfoliation, and massage for ultimate relaxation.', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop', stars: 5 },
  { id: 'cooking', badge: 'Culinary', title: 'Traditional Cooking Class', description: 'Learn to prepare authentic Moroccan dishes from local chefs in a beautiful riad setting.', image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=800&auto=format&fit=crop', stars: 5 },
  { id: 'coast', badge: 'Beach', title: 'Atlantic Coast Retreat', description: "Explore charming coastal towns, enjoy fresh seafood, and experience Morocco's laid-back beach culture.", image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', stars: 5 },
];

const BADGE_COLORS: Record<string, string> = {
  Adventure: 'bg-morocco-red',
  Trekking: 'bg-green-700',
  Cultural: 'bg-purple-800',
  Wellness: 'bg-teal-700',
  Culinary: 'bg-orange-600',
  Beach: 'bg-blue-700',
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
} as const satisfies Variants;

export function MoroccoCultureExperiences() {
  const [flipped, setFlipped] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth < 768 ? 300 : 450;
      scrollRef.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  return (
    <div className="bg-bg-deep text-white">

      <section className="py-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-morocco-gold/20 to-morocco-red/10 animate-pulse-slow pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md hover:border-morocco-gold/30 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="text-5xl font-black mb-2 gold-text-gradient">{s.value}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-morocco-gold/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-10">
            <p className="text-[10px] text-morocco-red font-black uppercase tracking-[0.3em] mb-4">Heritage & Identity</p>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">A Cultural <span className="gold-text-gradient">Mosaic</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
              Morocco's culture is a vibrant fusion of Arab, Berber, African, and European influences, creating a unique identity that captivates every visitor.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-10">
            {cultureCards.map((card) => (
              <motion.div
                key={card.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer group shadow-2xl border border-white/5"
                onClick={() => setFlipped(flipped === card.id ? null : card.id)}
              >
                <img src={card.image} alt={card.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <AnimatePresence>
                  {flipped !== card.id ? (
                    <motion.div key="front" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute bottom-0 left-0 right-0 p-10">
                      <h3 className="text-3xl font-black text-white mb-2">{card.title}</h3>
                      <p className="text-[10px] text-morocco-gold font-bold uppercase tracking-[0.2em] mt-3 group-hover:translate-x-2 transition-transform">Tap to explore →</p>
                    </motion.div>
                  ) : (
                    <motion.div key="back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-bg-deep/95 backdrop-blur-xl flex flex-col justify-center p-10">
                      <h3 className="text-3xl font-black text-morocco-gold mb-4">{card.title}</h3>
                      <p className="text-gray-300 text-sm mb-8 leading-relaxed font-medium">{card.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {card.tags.map((tag) => (
                          <span key={tag} className="bg-white/5 text-gray-300 text-[10px] px-4 py-2 rounded-full font-bold uppercase tracking-widest border border-white/10">{tag}</span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 bg-bg-surface relative overflow-hidden">
        <div className="absolute inset-0 grid-texture opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-10">
            <p className="text-[10px] text-morocco-red font-black uppercase tracking-[0.3em] mb-4">Unforgettable Journeys</p>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Moroccan <span className="gold-text-gradient">Experiences</span></h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: (i % 3) * 0.1 } } }}
                className="group relative h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl"
              >
                <img src={exp.image} alt={exp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                <span className={`absolute top-6 right-6 ${BADGE_COLORS[exp.badge] || 'bg-morocco-red'} text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg`}>
                  {exp.badge}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-10 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-black text-white mb-3 tracking-tighter">{exp.title}</h3>
                  <p className="text-gray-300 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-6 font-medium">{exp.description}</p>
                  <div className="flex gap-1">
                    {Array.from({ length: exp.stars }).map((_, si) => (
                      <motion.span 
                        key={si} 
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + (si * 0.1) }}
                        className="text-morocco-gold text-sm"
                      >
                        ★
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 bg-bg-deep relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-morocco-gold/20 to-transparent" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-6 gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-2xl">
              <p className="text-[10px] text-morocco-red font-black uppercase tracking-[0.4em] mb-4">Tastes of the Kingdom</p>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 text-white">Culinary <span className="gold-text-gradient">Delights</span></h2>
              <p className="text-gray-400 font-medium leading-relaxed">
                Discover the legendary flavors, intricate spices, and ancient recipes that make Moroccan gastronomy world-renowned.
              </p>
            </motion.div>
            
            <div className="flex gap-3">
              <button 
                onClick={() => scroll('left')}
                className="w-14 h-14 rounded-2xl glass-morphism flex items-center justify-center text-morocco-gold hover:bg-morocco-gold hover:text-white transition-all duration-300"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-14 h-14 rounded-2xl glass-morphism flex items-center justify-center text-morocco-gold hover:bg-morocco-gold hover:text-white transition-all duration-300"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-8 pb-16 snap-x snap-mandatory no-scrollbar scroll-smooth"
          >
            {moroccanFoods.map((food, i) => (
              <motion.div
                key={food.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: (i % 5) * 0.1, ease: [0.16, 1, 0.3, 1] } } }}
                className="min-w-[340px] md:min-w-[400px] bg-bg-surface rounded-[3rem] overflow-hidden snap-center flex-shrink-0 group hover:-translate-y-3 transition-all duration-700 border border-white/5 shadow-2xl"
              >
                <div className="h-56 overflow-hidden relative">
                  <img src={food.image} alt={food.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-transparent to-transparent opacity-60" />
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-10 h-10 rounded-full bg-morocco-gold/20 backdrop-blur-md border border-morocco-gold/30 flex items-center justify-center text-morocco-gold">
                      <span className="text-xs font-black">?</span>
                    </div>
                  </div>
                </div>
                <div className="p-10 pt-6">
                  <h3 className="text-3xl font-black tracking-tighter text-morocco-gold mb-4">{food.name}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium group-hover:text-gray-300 transition-colors">{food.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


