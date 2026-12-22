import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { amazighCities, saharaCities, generalCulture, amazighCulture, desertCulture, tourismHighlights } from '../../data/cities';
import { MapPin, Sparkles, Mountain, Tent, Music, Star } from 'lucide-react';

export function CultureSection() {
  const [activeTab, setActiveTab] = useState<'amazigh' | 'sahara' | 'culture' | 'tourism'>('amazigh');

  const tabs = [
    { id: 'amazigh', label: 'Amazigh Cities', icon: <Mountain className="w-5 h-5" /> },
    { id: 'sahara', label: 'Moroccan Sahara', icon: <Tent className="w-5 h-5" /> },
    { id: 'culture', label: 'Cultural Experiences', icon: <Music className="w-5 h-5" /> },
    { id: 'tourism', label: 'Tourism & Landmarks', icon: <Star className="w-5 h-5" /> },
  ];

  const fadeUpVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-6 bg-bg-light dark:bg-gray-950 transition-colors relative overflow-hidden" id="culture-section">
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-morocco-gold/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-morocco-red/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-morocco-gold/10 text-morocco-gold text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Kingdom Heritage
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 tracking-tight uppercase"
          >
            Discover <span className="text-morocco-red">Authentic Morocco</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Experience the vibrant traditions, breathtaking landscapes, and legendary hospitality that make Morocco unforgettable.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-morocco-red text-white shadow-lg shadow-morocco-red/30 scale-105' 
                  : 'bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <span className={activeTab === tab.id ? 'text-white' : 'text-morocco-gold'}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">

            {activeTab === 'amazigh' && (
              <motion.div 
                key="amazigh" 
                variants={fadeUpVariants} 
                initial="hidden" 
                animate="visible" 
                exit="hidden"
                className="flex flex-wrap justify-center gap-8"
              >
                <div className="w-full text-center mb-4">
                  <p className="text-gray-500 dark:text-gray-400 max-w-3xl mx-auto">
                    Amazigh cities are the heartlands where indigenous Amazigh culture, language, and traditions remain strongly present.
                  </p>
                </div>
                {amazighCities.map((city) => (
                  <div key={city.id} className="w-full md:w-[calc(33.333%-1.5rem)] min-w-[300px] max-w-[400px] group glass-morphism rounded-[2rem] overflow-hidden border-white/20 dark:border-white/5 flex flex-col hover:-translate-y-2 transition-transform duration-500">
                    <div className="h-64 overflow-hidden relative">
                      <img 
                        src={city.image || 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70'} 
                        alt={city.name} 
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop';
                        }}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent opacity-60"></div>
                      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white font-bold">
                        <MapPin className="w-4 h-4 text-morocco-gold" />
                        {city.name}
                      </div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <p className="text-gray-700 dark:text-gray-300 text-sm mb-6 flex-grow">{city.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {city.highlights.map((h, i) => (
                          <span key={i} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full">
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
            {activeTab === 'sahara' && (
              <motion.div 
                key="sahara" 
                variants={fadeUpVariants} 
                initial="hidden" 
                animate="visible" 
                exit="hidden"
                className="flex flex-wrap justify-center gap-8"
              >
                <div className="w-full text-center mb-4">
                  <p className="text-gray-500 dark:text-gray-400 max-w-3xl mx-auto">
                    The Moroccan Sahara is located in the south, known for its vast deserts, golden sand dunes, and unique culture.
                  </p>
                </div>
                {saharaCities.map((city) => (
                  <div key={city.id} className="w-full md:w-[calc(33.333%-1.5rem)] min-w-[300px] max-w-[400px] group glass-morphism rounded-[2rem] overflow-hidden border-white/20 dark:border-white/5 flex flex-col hover:shadow-2xl transition-all duration-500">
                    <div className="h-64 overflow-hidden relative">
                      <img 
                        src={city.image} 
                        alt={city.name} 
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1592172578991-51bac865e437?q=80&w=800&auto=format&fit=crop';
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                      />
                      <div className="absolute inset-0 bg-black/30"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <h3 className="text-3xl font-black text-white tracking-widest uppercase shadow-black drop-shadow-lg">{city.name}</h3>
                      </div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <p className="text-gray-700 dark:text-gray-300 text-sm mb-6 flex-grow">{city.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {city.highlights.map((h, i) => (
                          <span key={i} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-morocco-gold/10 text-morocco-gold rounded-full">
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'culture' && (
              <motion.div 
                key="culture" 
                variants={fadeUpVariants} 
                initial="hidden" 
                animate="visible" 
                exit="hidden"
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                <div className="glass-morphism rounded-[2rem] p-8 border-white/20 dark:border-white/5">
                  <h3 className="text-xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-wider flex items-center gap-3">
                    <Star className="text-morocco-red w-6 h-6" /> General Heritage
                  </h3>
                  <div className="space-y-6">
                    {generalCulture.map(c => (
                      <div key={c.id}>
                        <h4 className="font-bold text-morocco-gold mb-1">{c.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{c.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-morphism rounded-[2rem] p-8 border-white/20 dark:border-white/5 bg-gray-50/50 dark:bg-gray-900/50">
                  <h3 className="text-xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-wider flex items-center gap-3">
                    <Mountain className="text-morocco-red w-6 h-6" /> Amazigh Culture
                  </h3>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">One of the oldest cultures</p>
                  <div className="space-y-6">
                    {amazighCulture.map(c => (
                      <div key={c.id}>
                        <h4 className="font-bold text-morocco-gold mb-1">{c.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{c.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-morphism rounded-[2rem] p-8 border-white/20 dark:border-white/5">
                  <h3 className="text-xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-wider flex items-center gap-3">
                    <Tent className="text-morocco-red w-6 h-6" /> Desert Culture
                  </h3>
                  <div className="space-y-6">
                    {desertCulture.map(c => (
                      <div key={c.id}>
                        <h4 className="font-bold text-morocco-gold mb-1">{c.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{c.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'tourism' && (
              <motion.div 
                key="tourism" 
                variants={fadeUpVariants} 
                initial="hidden" 
                animate="visible" 
                exit="hidden"
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {['Restaurants', 'Hotels', 'Landmarks', 'Sahara Tourism'].map((category) => (
                  <div key={category} className="glass-morphism rounded-[2rem] p-8 border-white/20 dark:border-white/5">
                    <h3 className="text-lg font-black text-morocco-red mb-6 uppercase tracking-widest">{category}</h3>
                    <div className="space-y-6 relative">
                      <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gray-200 dark:bg-gray-800"></div>
                      {tourismHighlights.filter(t => t.category === category).map(t => (
                        <div key={t.id} className="relative pl-8">
                          <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-morocco-gold border-4 border-white dark:border-gray-950"></div>
                          <h4 className="font-bold text-gray-900 dark:text-white mb-1">{t.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{t.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
