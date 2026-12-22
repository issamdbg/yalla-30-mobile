import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Route, Star, Utensils, Hospital, Bus } from 'lucide-react';
import type { Stadium } from '../../data/stadiums';
import type { ProximityResult } from '../../utils/proximity';

interface StadiumProximityPanelProps {
  stadium: Stadium | null;
  proximity: ProximityResult | null;
  onClose: () => void;
}

export function StadiumProximityPanel({ stadium, proximity, onClose }: StadiumProximityPanelProps) {
  return (
    <AnimatePresence>
      {stadium && proximity && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-[#0f1115] border-l border-[#2a2d35] z-50 flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="bg-[#1a1d24] border-b border-[#2a2d35] p-6 flex items-start justify-between shrink-0">
              <div>
                <p className="text-[10px] text-[#e63946] font-black uppercase tracking-[2px] mb-1">
                  📍 What's Nearby
                </p>
                <h2 className="text-white font-black text-lg leading-tight">{stadium.name}</h2>
                <p className="text-[#8a8f9e] text-xs mt-1 capitalize">{stadium.cityId}</p>
              </div>
              <button
                onClick={onClose}
                className="text-[#8a8f9e] hover:text-white bg-[#2a2d35] rounded-full p-2 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Utensils className="w-4 h-4 text-[#ff9800]" />
                  <h3 className="text-[11px] font-black uppercase tracking-[1.5px] text-[#8a8f9e]">
                    Nearest Restaurants
                  </h3>
                </div>
                <div className="space-y-2">
                  {proximity.restaurants.length === 0 && (
                    <p className="text-[#8a8f9e] text-sm">No restaurants found nearby.</p>
                  )}
                  {proximity.restaurants.map((r) => (
                    <div
                      key={r.id}
                      className="bg-[#1a1d24] border border-[#2a2d35] rounded-[12px] p-4 flex items-center gap-4 hover:border-[#ff9800]/40 transition-colors"
                    >
                      <div className="w-11 h-11 rounded-[10px] bg-[#2e2210] border border-[#ff9800]/30 flex items-center justify-center text-xl shrink-0">
                        🍽️
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-bold text-sm truncate">{r.name}</p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="flex items-center gap-1 text-[#f5c518] text-xs">
                            <Star className="w-3 h-3 fill-current" /> {r.rating.toFixed(1)}
                          </span>
                          <span className="text-[#8a8f9e] text-xs flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {r.distanceKm.toFixed(1)} km
                          </span>
                        </div>
                      </div>
                      {r.routeUrl && (
                        <button
                          onClick={() => window.open(r.routeUrl, '_blank')}
                          className="shrink-0 p-2 rounded-lg bg-[#ff9800]/10 hover:bg-[#ff9800]/20 text-[#ff9800] transition-colors"
                        >
                          <Route className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Hospital className="w-4 h-4 text-[#2196f3]" />
                  <h3 className="text-[11px] font-black uppercase tracking-[1.5px] text-[#8a8f9e]">
                    Nearest Hospital
                  </h3>
                </div>
                {!proximity.hospital ? (
                  <p className="text-[#8a8f9e] text-sm">No hospital data found nearby.</p>
                ) : (
                  <div className="bg-[#1a1d24] border border-[#2a2d35] rounded-[12px] p-4 flex items-center gap-4 hover:border-[#2196f3]/40 transition-colors">
                    <div className="w-11 h-11 rounded-[10px] bg-[#1a2030] border border-[#2196f3]/30 flex items-center justify-center text-xl shrink-0">
                      🏥
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-bold text-sm truncate">{proximity.hospital.name}</p>
                      <span className="text-[#8a8f9e] text-xs flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" /> {proximity.hospital.distanceKm.toFixed(1)} km away
                      </span>
                    </div>
                    {proximity.hospital.routeUrl && (
                      <button
                        onClick={() => window.open(proximity.hospital!.routeUrl, '_blank')}
                        className="shrink-0 px-3 py-1.5 rounded-lg bg-[#2196f3] hover:bg-[#1976d2] text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                      >
                        <Route className="w-3.5 h-3.5" /> Go
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Bus className="w-4 h-4 text-[#00bcd4]" />
                  <h3 className="text-[11px] font-black uppercase tracking-[1.5px] text-[#8a8f9e]">
                    Nearest Transport
                  </h3>
                </div>
                {!proximity.transport ? (
                  <p className="text-[#8a8f9e] text-sm">No transport data found nearby.</p>
                ) : (
                  <div className="bg-[#1a1d24] border border-[#2a2d35] rounded-[12px] p-4 flex items-center gap-4 hover:border-[#00bcd4]/40 transition-colors">
                    <div className="w-11 h-11 rounded-[10px] bg-[#102a2e] border border-[#00bcd4]/30 flex items-center justify-center text-xl shrink-0">
                      🚌
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-bold text-sm truncate">{proximity.transport.name}</p>
                      <span className="text-[#8a8f9e] text-xs flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" /> {proximity.transport.distanceKm.toFixed(1)} km away
                      </span>
                    </div>
                    {proximity.transport.routeUrl && (
                      <button
                        onClick={() => window.open(proximity.transport!.routeUrl, '_blank')}
                        className="shrink-0 p-2 rounded-lg bg-[#00bcd4]/10 hover:bg-[#00bcd4]/20 text-[#00bcd4] transition-colors"
                      >
                        <Route className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>

            </div>

            <div className="border-t border-[#2a2d35] p-4 bg-[#1a1d24] shrink-0">
              <p className="text-center text-[10px] text-[#8a8f9e] uppercase tracking-widest">
                Distances calculated from stadium entrance
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
