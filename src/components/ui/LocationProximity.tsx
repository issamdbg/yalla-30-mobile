import { useState } from 'react';
import { Navigation, Loader2, Wifi, WifiOff, Hospital, Utensils, Train, MapPin, AlertCircle } from 'lucide-react';
import { getStadiumProximity } from '../../utils/proximity';
import { tourism as staticTourism } from '../../data/tourism';
import type { ProximityResult } from '../../utils/proximity';

type Status = 'idle' | 'locating' | 'loading' | 'done' | 'error';

interface LocationProximityProps {
  onIgnore?: () => void;
}

export function LocationProximity({ onIgnore }: LocationProximityProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<ProximityResult | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setErrorMsg('Geolocation is not supported by your browser.');
      setStatus('error');
      return;
    }
    setStatus('locating');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setStatus('loading');
        const coords: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        try {
          const data = await getStadiumProximity(coords, staticTourism);
          if (data) {
            setResult(data);
            setStatus('done');
          } else {
            setErrorMsg('AI backend is offline. Start the Python server with npm run dev.');
            setStatus('error');
          }
        } catch {
          setErrorMsg('Could not reach the PyTorch backend. Make sure it is running.');
          setStatus('error');
        }
      },
      (err) => {
        setErrorMsg(err.message || 'Location access denied.');
        setStatus('error');
      },
      { timeout: 10000 }
    );
  };

  return (
    <div
      className="rounded-3xl border border-white/10 p-6 md:p-8"
      style={{ background: 'rgba(255,255,255,0.03)' }}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-2xl bg-morocco-red/10 border border-morocco-red/20 flex items-center justify-center">
          <Navigation size={18} className="text-morocco-red" />
        </div>
        <div>
          <p className="text-[10px] font-black text-morocco-red uppercase tracking-[0.2em]">PyTorch AI Engine</p>
          <h3 className="text-lg font-black text-white tracking-tight">Nearest Amenities</h3>
        </div>
      </div>
      <p className="text-xs text-gray-500 mb-6 leading-relaxed">
        Allow location access calculate your nearest hospital, restaurants, and transport using real-time tensor geodesics.
      </p>

      {(status === 'idle' || status === 'error') && (
        <>
          {status === 'error' && (
            <div className="flex items-start gap-3 mb-5 p-4 rounded-2xl bg-red-500/5 border border-red-500/15">
              <AlertCircle size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-red-400">{errorMsg}</p>
            </div>
          )}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleLocate}
              className="flex-1 flex items-center justify-center gap-2 py-4 px-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
              style={{
                background: 'linear-gradient(135deg, #C1272D, #a01f24)',
                boxShadow: '0 8px 24px rgba(193,39,45,0.25)',
                color: 'white',
              }}
            >
              <MapPin size={16} />
              Use My Location
            </button>
            <button
              onClick={() => onIgnore?.()}
              className="sm:w-auto w-full px-6 py-4 rounded-2xl font-black text-sm uppercase tracking-widest bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center"
            >
              Ignore
            </button>
          </div>
        </>
      )}

      {status === 'locating' && (
        <div className="flex flex-col items-center py-6 gap-3">
          <Loader2 size={32} className="text-morocco-red animate-spin" />
          <p className="text-sm font-bold text-white">Requesting location…</p>
          <p className="text-xs text-gray-500">Please allow location access in your browser</p>
        </div>
      )}

      {status === 'loading' && (
        <div className="flex flex-col items-center py-6 gap-3">
          <div className="relative">
            <Loader2 size={32} className="text-morocco-gold animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Wifi size={14} className="text-morocco-gold" />
            </div>
          </div>
          <p className="text-sm font-bold text-white">Running PyTorch inference…</p>
          <p className="text-xs text-gray-500">Calculating tensor geodesic distances</p>
        </div>
      )}

      {status === 'done' && result && (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-red-500/5 border border-red-500/10">
            <div className="w-8 h-8 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
              <Hospital size={16} className="text-red-400" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black text-red-400 uppercase tracking-widest">Nearest Hospital</p>
              {result.hospital ? (
                <>
                  <p className="text-sm font-bold text-white truncate">{result.hospital.name}</p>
                  <p className="text-xs text-gray-500">{result.hospital.distanceKm.toFixed(1)} km away · {result.hospital.cityId}</p>
                </>
              ) : (
                <p className="text-xs text-gray-500">None found in dataset</p>
              )}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-morocco-gold/5 border border-morocco-gold/10">
            <div className="flex items-center gap-2 mb-3">
              <Utensils size={14} className="text-morocco-gold" />
              <p className="text-[10px] font-black text-morocco-gold uppercase tracking-widest">Closest Restaurants</p>
            </div>
            {result.restaurants.length > 0 ? (
              <div className="space-y-2">
                {result.restaurants.map((r, i) => (
                  <div key={r.id} className="flex items-center justify-between">
                    <p className="text-xs font-bold text-white truncate flex-1 mr-2">
                      <span className="text-gray-600 mr-1.5">{i + 1}.</span>{r.name}
                    </p>
                    <span className="text-[10px] text-gray-500 flex-shrink-0">{r.distanceKm.toFixed(1)} km</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-500">None found in dataset</p>
            )}
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
              <Train size={16} className="text-blue-400" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Nearest Transport</p>
              {result.transport ? (
                <>
                  <p className="text-sm font-bold text-white truncate">{result.transport.name}</p>
                  <p className="text-xs text-gray-500">{result.transport.distanceKm.toFixed(1)} km away · {result.transport.cityId}</p>
                </>
              ) : (
                <p className="text-xs text-gray-500">None found in dataset</p>
              )}
            </div>
          </div>

          <button
            onClick={() => { setStatus('idle'); setResult(null); }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 transition-all border border-white/5"
          >
            <WifiOff size={14} />
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
