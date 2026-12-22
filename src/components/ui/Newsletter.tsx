import { Mail, ArrowRight } from 'lucide-react';

export function Newsletter() {
  return (
    <section className="py-32 bg-bg-light dark:bg-gray-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-[3rem] overflow-hidden relative shadow-2xl group">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-morocco-red/30 rounded-full blur-[100px] mix-blend-screen pointer-events-none group-hover:scale-110 transition-transform duration-1000"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-morocco-gold/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none group-hover:scale-110 transition-transform duration-1000"></div>

          <div className="relative z-10 p-12 md:p-24 flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="lg:w-1/2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-morocco-gold text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-morocco-gold animate-pulse"></div>
                Join the kingdom
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tighter leading-none">
                Stay in the <span className="text-morocco-red">Game.</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-md leading-relaxed font-medium">
                Be the first to know about ticket drops, hospitality packages, and exclusive World Cup news.
              </p>
            </div>

            <div className="lg:w-1/2 w-full max-w-xl">
              <form className="relative group/form" onSubmit={(e) => e.preventDefault()}>
                <div className="relative flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-grow">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within/form:text-morocco-red transition-colors" />
                    <input 
                      type="email" 
                      placeholder="your@email.com" 
                      className="w-full pl-16 pr-6 py-6 bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-2xl focus:outline-none focus:ring-4 focus:ring-morocco-red/20 focus:bg-white/10 transition-all font-bold tracking-wide"
                      required
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="sm:absolute right-2 top-2 sm:bottom-2 px-8 py-4 bg-morocco-red hover:bg-red-700 text-white font-black rounded-xl transition-all shadow-[0_10px_20px_-5px_rgba(193,39,45,0.4)] flex items-center justify-center gap-3 active:scale-95"
                  >
                    SUBSCRIBE
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-6 justify-center lg:justify-start">
                   <div className="w-2 h-2 rounded-full bg-morocco-green"></div>
                   <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                     No spam. Only the best of Morocco 2030.
                   </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
