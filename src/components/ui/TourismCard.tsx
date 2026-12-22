import { useState } from 'react';
import type { TourismItem } from '../../types/tourism';
import { MapPin, Info, Route, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TourismCardProps {
  item: TourismItem;
}

const categoryStats: Record<string, { icon: string, accent: string, bg: string }> = {
  pharmacy: { icon: '💊', accent: '#e63946', bg: '#2a1f2e' },
  hospital: { icon: '🏥', accent: '#2196f3', bg: '#1a2030' },
  school: { icon: '🎓', accent: '#9c27b0', bg: '#1e1a2e' },
  restaurant: { icon: '🍽️', accent: '#ff9800', bg: '#2e2210' },
  hotel: { icon: '🛎️', accent: '#f5c518', bg: '#2a2510' },
  attraction: { icon: '🗺️', accent: '#4caf50', bg: '#1a2e1a' },
  transport: { icon: '🚌', accent: '#00bcd4', bg: '#102a2e' },
  bank: { icon: '🏦', accent: '#3f51b5', bg: '#1a1d30' },
  exchange: { icon: '💱', accent: '#8bc34a', bg: '#1a301e' },
  company: { icon: '🏢', accent: '#e91e63', bg: '#2e1a24' },
};

export function TourismCard({ item }: TourismCardProps) {
  const [showModal, setShowModal] = useState(false);

  const stats = categoryStats[item.category] || categoryStats['attraction'];

  
  const getBudgetTag = () => {
    switch(item.budget) {
      case 'low': return '💚 Low Budget';
      case 'medium': return '🟡 Medium Budget';
      case 'premium': return '🔴 Luxury';
      default: return '🟡 Medium Budget';
    }
  };

  return (
    <>
      <div className="group w-full max-w-[720px] bg-[#1a1d24] border border-[#2a2d35] rounded-[14px] p-[14px] sm:p-[18px] flex flex-col sm:flex-row gap-[14px] hover:-translate-y-[2px] hover:border-[#e63946] transition-all duration-300 shadow-lg cursor-default">
        
        {}
        <div 
          className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: stats.bg, border: `1.5px solid ${stats.accent}` }}
        >
          <span className="text-[22px] leading-none">{stats.icon}</span>
        </div>

        {}
        <div className="flex-1 flex flex-col justify-center min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="text-white font-bold text-[14px] truncate leading-tight">
              {item.name}
            </h3>
            <span className="text-[#f5c518] text-[12px] font-black flex items-center gap-1 shrink-0 bg-[#2a2510] px-1.5 py-0.5 rounded-md">
              <span className="text-[10px]">⭐</span> {item.rating.toFixed(1)}
            </span>
          </div>

          <div className="flex items-center gap-1.5 mb-2.5">
            <MapPin className="w-3 h-3 text-[#8a8f9e] shrink-0" />
            <p className="text-[#8a8f9e] text-[11px] truncate">{item.address}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {}
            <span className="px-2.5 py-0.5 rounded-[20px] bg-[#2a2d35] text-[#f5c518] text-[10px] uppercase font-bold tracking-wider">
              {getBudgetTag()}
            </span>
            
            {}
            {item.tags?.values?.map((tag) => {
              
              const is24h = tag.includes('24/7') || tag.includes('Emergency') || tag.toLowerCase().includes('open');
              
              if (is24h) {
                return (
                  <span key={tag} className="px-2.5 py-0.5 rounded-[20px] bg-[#1a2e1a] text-[#4caf50] text-[10px] uppercase font-bold tracking-wider border border-[#4caf50]/20">
                    {tag}
                  </span>
                );
              }
              return (
                <span key={tag} className="px-2.5 py-0.5 rounded-[20px] text-[10px] uppercase font-bold tracking-wider border"
                  style={{ backgroundColor: `${stats.accent}15`, color: stats.accent, borderColor: `${stats.accent}30` }}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </div>

        {}
        <div className="flex sm:flex-col gap-2 min-w-[90px] justify-center sm:justify-start pt-2 sm:pt-0 border-t sm:border-t-0 border-[#2a2d35]">
          <button 
            onClick={() => setShowModal(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-[10px] py-[6px] border border-[#3a3d45] hover:border-[#8a8f9e] bg-transparent text-white text-[11px] font-[600] rounded-[8px] transition-colors"
          >
            <Info className="w-3.5 h-3.5" /> Info
          </button>
          
          <button 
            onClick={() => item.routeUrl && window.open(item.routeUrl, '_blank')}
            disabled={!item.routeUrl}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-[10px] py-[6px] text-white text-[11px] font-[600] rounded-[8px] transition-colors ${
              item.routeUrl 
                ? 'bg-[#e63946] hover:bg-[#ff4d5a] shadow-lg shadow-[#e63946]/20' 
                : 'bg-[#2a2d35] text-gray-500 cursor-not-allowed'
            }`}
          >
            <Route className="w-3.5 h-3.5" /> Route
          </button>
        </div>
      </div>

      {}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }} 
              className="relative w-full max-w-lg bg-[#1a1d24] border border-[#2a2d35] rounded-[20px] p-6 shadow-2xl z-10"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white bg-[#2a2d35] rounded-full p-1.5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-4 mb-6">
                <div 
                  className="w-[60px] h-[60px] rounded-[16px] flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: stats.bg, border: `2px solid ${stats.accent}` }}
                >
                  <span className="text-[28px] leading-none">{stats.icon}</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white leading-tight mb-1">{item.name}</h2>
                  <p className="text-[#8a8f9e] text-sm flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {item.cityId.charAt(0).toUpperCase() + item.cityId.slice(1)}</p>
                </div>
              </div>
              
              <div className="bg-[#0f1115] border border-[#2a2d35] rounded-[12px] p-4 mb-6">
                <p className="text-gray-300 text-[13px] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <button 
                onClick={() => { setShowModal(false); item.routeUrl && window.open(item.routeUrl, '_blank'); }}
                disabled={!item.routeUrl}
                className="w-full py-3 bg-[#e63946] hover:bg-[#ff4d5a] text-white font-bold rounded-xl transition-colors shadow-lg shadow-[#e63946]/20 flex justify-center items-center gap-2"
              >
                <Route className="w-4 h-4" /> Get Directions
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
