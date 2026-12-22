import { MapPin, Route } from 'lucide-react';
import { teams } from '../../data/teams';
import type { Match } from '../../data/matches';
import { stadiums } from '../../data/stadiums';
import { useTranslation } from 'react-i18next';


const NATIONAL_COLORS: Record<string, string> = {
  morocco: '#c40000',
  spain: '#c60b1e',
  france: '#002395',
  england: '#cf081f',
  brazil: '#009c3b',
  japan: '#bc002d',
  argentina: '#74acdf',
  senegal: '#00853f',
  portugal: '#006600',
  germany: '#000000',
  usa: '#002868',
};


const getFlagUrl = (isoCode: string, name: string) => {
  if (name.toLowerCase() === 'england') return 'https://flagcdn.com/w80/gb-eng.png';
  if (name.toLowerCase() === 'wales') return 'https://flagcdn.com/w80/gb-wls.png';
  if (name.toLowerCase() === 'scotland') return 'https://flagcdn.com/w80/gb-sct.png';
  return `https://flagcdn.com/w80/${isoCode.toLowerCase()}.png`;
};

interface MatchCardProps {
  match: Match;
  onStadiumClick?: (stadiumId: string) => void;
}

export function MatchCard({ match, onStadiumClick }: MatchCardProps) {
  const { t } = useTranslation();
  
  const homeTeam = teams.find(t => t.id === match.homeTeamId);
  const awayTeam = teams.find(t => t.id === match.awayTeamId);
  const stadium = stadiums.find(s => s.id === match.stadiumId);

  const matchDate = new Date(match.date);
  
  
  const homeColor = homeTeam ? (NATIONAL_COLORS[homeTeam.nameKey.toLowerCase()] || '#2a2d35') : '#2a2d35';
  const awayColor = awayTeam ? (NATIONAL_COLORS[awayTeam.nameKey.toLowerCase()] || '#2a2d35') : '#2a2d35';
  
  const homeFlag = homeTeam ? getFlagUrl(homeTeam.flagUrl, homeTeam.nameKey) : '';
  const awayFlag = awayTeam ? getFlagUrl(awayTeam.flagUrl, awayTeam.nameKey) : '';

  return (
    <div className="group bg-[#141720] border border-[#2a2d35] rounded-[16px] flex flex-col overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(230,57,70,0.2)] hover:-translate-y-1 relative h-[auto] sm:h-[160px]">
      
      {}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {}
      <div className="flex justify-between items-center px-4 py-3 z-10 border-b border-[#2a2d35]/60">
        <span className="text-[10px] uppercase tracking-[1.5px] text-[#8a8f9e] font-bold">
          {match.stage} • {match.groupId?.replace('-', ' ')}
        </span>
        
        <div>
          {match.status === 'live' && (
            <div className="bg-[#e63946] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center shadow-[0_0_10px_rgba(230,57,70,0.5)]">
              <span className="w-[7px] h-[7px] bg-white rounded-full mr-1.5 animate-[pulse-live_1.2s_ease-in-out_infinite]"></span>
              LIVE
            </div>
          )}
          {match.status === 'finished' && (
            <div className="bg-[#2a2d35] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
              FT
            </div>
          )}
          {match.status === 'upcoming' && (
            <div className="text-[#f5c518] text-[11px] font-bold tracking-wider">
              {matchDate.toLocaleDateString()}
            </div>
          )}
        </div>
      </div>

      {}
      <div className="flex flex-1 z-10 relative">
        
        {}
        <div 
          className="flex-1 flex flex-col items-center justify-center py-4 px-2"
          style={{ background: `linear-gradient(to right, ${homeColor}26 0%, transparent 100%)` }}
        >
          {homeTeam && (
            <>
              <img src={homeFlag} alt={homeTeam.nameKey} className="w-[52px] sm:w-[72px] h-[34px] sm:h-[48px] object-cover rounded-[8px] shadow-[0_4px_12px_rgba(0,0,0,0.4)] mb-2" />
              <span className="text-[13px] font-bold text-white uppercase tracking-[1px] text-center leading-tight">
                {t(`teams.${homeTeam.nameKey}`, homeTeam.nameKey)}
              </span>
            </>
          )}
        </div>

        {}
        <div className="w-[100px] sm:w-[140px] flex flex-col items-center justify-center shrink-0">
          {(match.status === 'live' || match.status === 'finished') ? (
            <div className="flex flex-col items-center">
              <span className="text-[16px] mb-1">⚽</span>
              <div className="flex items-center gap-2">
                <span className="text-[38px] font-[900] text-white leading-none">{match.homeScore}</span>
                <span className="text-[24px] font-[300] text-[#e63946] mb-1">-</span>
                <span className="text-[38px] font-[900] text-white leading-none">{match.awayScore}</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <span className="text-[20px] font-[900] bg-clip-text text-transparent bg-gradient-to-br from-[#e63946] to-[#f5c518] tracking-widest">
                VS
              </span>
              <div className="text-[11px] text-[#8a8f9e] font-bold mt-1 flex flex-col items-center gap-1.5">
                <span className="text-[16px] animate-[spin-ball_4s_linear_infinite]">⚽</span>
                <span>⏱ {matchDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
          )}
        </div>

        {}
        <div 
           className="flex-1 flex flex-col items-center justify-center py-4 px-2"
           style={{ background: `linear-gradient(to left, ${awayColor}26 0%, transparent 100%)` }}
        >
          {awayTeam && (
            <>
              <img src={awayFlag} alt={awayTeam.nameKey} className="w-[52px] sm:w-[72px] h-[34px] sm:h-[48px] object-cover rounded-[8px] shadow-[0_4px_12px_rgba(0,0,0,0.4)] mb-2" />
              <span className="text-[13px] font-bold text-white uppercase tracking-[1px] text-center leading-tight">
                {t(`teams.${awayTeam.nameKey}`, awayTeam.nameKey)}
              </span>
            </>
          )}
        </div>
      </div>

      {}
      <div className="border-t border-[#2a2d35] py-2 flex items-center justify-between px-4 z-10 bg-black/10">
        <div className="flex items-center gap-1">
          <MapPin className="w-3 h-3 text-[#8a8f9e]" />
          <span className="text-[11px] text-[#8a8f9e] font-medium tracking-wide">
            {stadium?.name}
          </span>
        </div>
        
        {onStadiumClick && match.stadiumId && (
          <button
            onClick={() => onStadiumClick(match.stadiumId!)}
            className="text-[10px] font-black uppercase tracking-widest text-[#e63946] hover:text-white bg-[#e63946]/10 hover:bg-[#e63946] px-2.5 py-1 rounded-md transition-all flex items-center gap-1"
          >
            <Route className="w-3 h-3" /> Nearby
          </button>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse-live {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
        @keyframes spin-ball {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}} />
    </div>
  );
}
