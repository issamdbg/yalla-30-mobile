import { useState } from 'react';
import { Settings, Sparkles, Map, Building, Compass, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function RecommendationEngine() {
  const [budget, setBudget] = useState('medium');
  const [vibe, setVibe] = useState('culture');

  return (
    <div className="glass-morphism p-8 md:p-10 rounded-[3rem] shadow-2xl relative overflow-hidden border-white/20 dark:border-white/10 group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-morocco-red/10 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none group-hover:bg-morocco-red/20 transition-colors duration-700"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-morocco-gold/10 rounded-full blur-[80px] -ml-20 -mb-20 pointer-events-none group-hover:bg-morocco-gold/20 transition-colors duration-700"></div>

      <div className="flex items-center gap-4 mb-10 relative z-10">
        <div className="w-14 h-14 bg-gradient-to-br from-morocco-red to-red-800 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-morocco-red/20 animate-pulse-slow">
          <Sparkles className="w-7 h-7" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white leading-tight tracking-tighter">Smart <span className="text-morocco-red">Itinerary</span></h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-widest">AI-Powered Experience</p>
        </div>
      </div>

      <div className="space-y-8 relative z-10">
        <div>
          <label className="block text-xs font-black text-gray-400 dark:text-gray-500 mb-4 uppercase tracking-[0.2em]">Select Your Budget</label>
          <div className="flex gap-3">
            {[
              { id: 'low', label: 'Budget', price: '$' },
              { id: 'medium', label: 'Comfort', price: '$$' },
              { id: 'premium', label: 'Luxury', price: '$$$' }
            ].map(b => (
              <button 
                key={b.id}
                onClick={() => setBudget(b.id)}
                className={`flex-1 flex flex-col items-center py-4 px-2 rounded-2xl text-xs font-bold transition-all border-2 ${
                  budget === b.id 
                    ? 'bg-gray-950 dark:bg-white border-gray-950 dark:border-white text-white dark:text-gray-950 shadow-xl scale-105' 
                    : 'bg-white/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-morocco-red/30'
                }`}
              >
                <span className="mb-1">{b.label}</span>
                <span className={budget === b.id ? 'opacity-100' : 'opacity-40'}>{b.price}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
           <label className="block text-xs font-black text-gray-400 dark:text-gray-500 mb-4 uppercase tracking-[0.2em]">Define Your Vibe</label>
           <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'culture', label: 'Tradition', icon: <Building className="w-4 h-4" /> },
              { id: 'nature', label: 'Adventure', icon: <Compass className="w-4 h-4" /> },
              { id: 'party', label: 'Nightlife', icon: <Sparkles className="w-4 h-4" /> },
              { id: 'football', label: 'Football', icon: <Map className="w-4 h-4" /> }
            ].map(v => (
              <button 
                key={v.id}
                onClick={() => setVibe(v.id)}
                className={`flex items-center gap-3 py-4 px-5 rounded-2xl text-xs font-bold transition-all border-2 ${
                  vibe === v.id 
                    ? 'bg-morocco-gold/10 border-morocco-gold text-morocco-red' 
                    : 'bg-white/50 dark:bg-gray-800/50 border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-morocco-gold/30'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${vibe === v.id ? 'bg-morocco-gold text-white' : 'bg-gray-100 dark:bg-gray-700'}`}>
                  {v.icon}
                </div>
                {v.label}
              </button>
            ))}
           </div>
        </div>

        <div className="pt-6">
          <Link 
            to={`/tourism?budget=${budget}&vibe=${vibe}`} 
            className="group flex w-full items-center justify-between px-8 py-5 bg-morocco-red hover:bg-red-700 text-white font-black rounded-2xl transition-all shadow-[0_20px_40px_-10px_rgba(193,39,45,0.3)] hover:-translate-y-1 active:scale-95"
          >
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
              GENERATE GUIDE
            </div>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
          <div className="flex items-center justify-center gap-2 mt-6">
             <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-900 bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                  </div>
                ))}
             </div>
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
               Joined by 12k+ fans today
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
