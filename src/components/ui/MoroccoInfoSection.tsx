import { motion, type Variants } from 'framer-motion';

const timeline = [
  {
    era: 'Pre-Roman',
    title: 'Ancient Morocco (Before 40 BCE)',
    description: 'Inhabited by Berber tribes, Morocco was part of the Carthaginian sphere before becoming a Roman province. The ancient city of Volubilis stands as a testament to this era.',
  },
  {
    era: 'Arab Conquest',
    title: 'Islamic Morocco (7th Century)',
    description: 'Arab armies brought Islam to Morocco, leading to the establishment of the first Moroccan Muslim state by Idris I in 788 CE. The city of Fes became a center of learning and culture.',
  },
  {
    era: 'Golden Age',
    title: 'Almoravid & Almohad Dynasties (11th–13th Century)',
    description: 'These Berber dynasties unified Morocco and established an empire stretching from Spain to Senegal. They built magnificent mosques and promoted learning across the Islamic world.',
  },
  {
    era: 'Independence',
    title: 'Modern Morocco (1956–Present)',
    description: 'After gaining independence from France and Spain in 1956, Morocco has developed into a modern constitutional monarchy while preserving its rich cultural heritage.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
} as const satisfies Variants;

export function MoroccoInfoSection() {
  return (
    <section className="py-6 bg-bg-deep relative overflow-hidden">
      {/* Background Textures */}
      <div className="absolute inset-0 grid-texture opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-morocco-gold/30 to-transparent" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeUp} 
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-[1px] bg-morocco-red" />
            <p className="text-[10px] text-morocco-red font-black uppercase tracking-[0.3em]">A Journey Through Time</p>
            <div className="w-10 h-[1px] bg-morocco-red" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-6">
            1200 Years of <span className="gold-text-gradient">History</span>
          </h2>
          <div className="w-20 h-1 bg-morocco-gold/50 mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-12 relative">
          {/* Vertical Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-morocco-gold/50 via-morocco-red/30 to-morocco-gold/50 md:-translate-x-1/2 opacity-50" />
          
          {timeline.map((item, i) => (
            <motion.div
              key={item.era}
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-50px" }}
              variants={{ 
                hidden: { opacity: 0, y: 40 }, 
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] } } 
              }}
              className={`relative flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Timeline Marker */}
              <div className="absolute left-6 md:left-1/2 top-2 w-4 h-4 rounded-full bg-bg-deep border-2 border-morocco-gold shadow-[0_0_15px_rgba(212,175,55,0.4)] z-20 md:-translate-x-1/2" />
              
              {/* Content Side */}
              <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                <div className="glass-morphism p-8 rounded-3xl border-white/5 hover:border-morocco-gold/30 transition-all duration-500 group">
                  <div className={`flex items-center gap-3 mb-4 ${i % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                    <span className="text-[10px] bg-morocco-gold/10 text-morocco-gold px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-morocco-gold/20">
                      {item.era}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white mb-3 group-hover:text-morocco-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
              
              {/* Spacer for the other side on desktop */}
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

