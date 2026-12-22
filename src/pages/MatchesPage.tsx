import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import type { Match } from '../data/matches';
import type { Group } from '../data/groups';
import type { NewsArticle } from '../data/news';
import { matches as staticMatches } from '../data/matches';
import { MatchCard } from '../components/ui/MatchCard';
import { GroupTable } from '../components/ui/GroupTable';
import { NewsCard } from '../components/ui/NewsCard';
import { StadiumProximityPanel } from '../components/ui/StadiumProximityPanel';
import { stadiums } from '../data/stadiums';
import { tourism as staticTourism } from '../data/tourism';
import { getStadiumProximity } from '../utils/proximity';
import { Search, Calendar as CalendarIcon, List, Newspaper, Trophy, Ticket, Bell, ArrowRight } from 'lucide-react';

export default function MatchesPage() {
  const [activeTab, setActiveTab] = useState<'calendar' | 'groups' | 'news' | 'tickets'>('calendar');
  const [searchQuery, setSearchQuery] = useState('');
  const [matches, setMatches] = useState<Match[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [ticketCategory, setTicketCategory] = useState('all');
  const [proximityStadiumId, setProximityStadiumId] = useState<string | null>(null);

  const activeStadium = proximityStadiumId ? stadiums.find(s => s.id === proximityStadiumId) || null : null;
  const [activeProximity, setActiveProximity] = useState<any>(null);

  useEffect(() => {
    if (activeStadium) {
      getStadiumProximity(activeStadium.coordinates, staticTourism)
        .then(result => {
          setActiveProximity(result);
        })
        .catch(() => {
          setActiveProximity(null);
        });
    } else {
      setActiveProximity(null);
    }
  }, [proximityStadiumId]);

  useEffect(() => {
    if (!db) { setLoading(false); return; }
    const qMatches = query(collection(db, 'matches'), orderBy('date', 'asc'));
    const unsubMatches = onSnapshot(qMatches, (snapshot) => {
      setMatches(snapshot.docs.map(doc => ({ ...doc.data() } as Match)));
    });

    const qGroups = query(collection(db, 'groups'), orderBy('name', 'asc'));
    const unsubGroups = onSnapshot(qGroups, (snapshot) => {
      setGroups(snapshot.docs.map(doc => ({ ...doc.data() } as Group)));
    });

    const qNews = query(collection(db, 'news'), orderBy('date', 'desc'));
    const unsubNews = onSnapshot(qNews, (snapshot) => {
      setNews(snapshot.docs.map(doc => ({ ...doc.data() } as NewsArticle)));
      setLoading(false);
    });

    return () => {
      unsubMatches();
      unsubGroups();
      unsubNews();
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-light dark:bg-gray-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-morocco-red border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const filteredMatches = matches.filter(m =>
    m.stage.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const upcomingMatches = (matches.length > 0 ? matches : staticMatches).filter(m => m.status === 'upcoming');
  const filteredTickets = ticketCategory === 'all'
    ? upcomingMatches
    : ticketCategory === 'morocco'
    ? upcomingMatches.filter(m => m.homeTeamId?.toLowerCase().includes('mar') || m.awayTeamId?.toLowerCase().includes('mar'))
    : upcomingMatches.filter(m => ['quarter', 'semi', 'final', 'round of 16'].some(s => m.stage?.toLowerCase().includes(s)));

  const tabs = [
    { id: 'calendar', label: 'Calendar', icon: <CalendarIcon className="w-4 h-4" /> },
    { id: 'groups',   label: 'Groups',   icon: <List className="w-4 h-4" /> },
    { id: 'news',     label: 'News',     icon: <Newspaper className="w-4 h-4" /> },
    { id: 'tickets',  label: 'Tickets',  icon: <Ticket className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-bg-light dark:bg-gray-950 min-h-screen pb-20 transition-colors">
      <Helmet>
        <title>{activeTab === 'tickets' ? 'Get Match Tickets' : activeTab === 'news' ? 'Tournament News' : activeTab === 'groups' ? 'Group Standings' : 'Match Schedule'} | Yalla 30 — Morocco 2030</title>
        <meta name="description" content="Follow every match of the 2030 FIFA World Cup in Morocco. Live match calendar, group standings, latest news, and official ticket links." />
        <meta property="og:title" content="2030 World Cup Match Schedule | Yalla 30" />
        <meta property="og:description" content="Track tournament brackets, group standings, and secure your World Cup seats." />
      </Helmet>

      <div className={`relative h-[400px] flex items-center justify-center overflow-hidden mb-12 ${activeTab === 'tickets' ? 'bg-morocco-red' : 'bg-gray-900'} transition-colors duration-500`}>
        <div className="absolute inset-0 z-0">
          <img
            src={activeTab === 'tickets'
              ? "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2000&auto=format&fit=crop"
              : "https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=2000&auto=format&fit=crop"}
            alt="Stadium"
            className="w-full h-full object-cover opacity-20 scale-105 transition-all duration-700"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${activeTab === 'tickets' ? 'from-morocco-red via-morocco-red/40' : 'from-gray-950 via-gray-950/40'} to-transparent`}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-morphism text-morocco-gold text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            {activeTab === 'tickets' ? <Ticket className="w-3 h-3 text-morocco-gold" /> : <Trophy className="w-3 h-3" />}
            {activeTab === 'tickets' ? 'Official FIFA Partnership' : 'Tournament Center'}
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase leading-none">
            {activeTab === 'tickets'
              ? <>Secure Your <br/><span className="text-morocco-gold">Kingdom Seat</span></>
              : <>Match <span className="text-morocco-red">Schedule</span></>}
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10 font-medium">
            {activeTab === 'tickets'
              ? 'From the opening ceremony to the grand finale. Experience the 2030 World Cup live in Morocco.'
              : 'Follow every moment of the 2030 tournament in Morocco. Real-time updates and full tournament coverage.'}
          </p>

          {activeTab !== 'tickets' && (
            <div className="max-w-2xl mx-auto relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:text-morocco-red transition-colors" />
              <input
                type="text"
                placeholder="Search by team, city, or stadium..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-16 pr-6 py-5 glass-morphism border-white/10 text-white placeholder-gray-500 rounded-2xl focus:outline-none focus:ring-4 focus:ring-morocco-red/30 focus:bg-white/10 transition-all font-bold tracking-wide"
              />
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex p-2 glass-morphism dark:bg-gray-900/50 border-white/10 dark:border-white/5 rounded-[1.5rem] shadow-xl mb-12 overflow-x-auto no-scrollbar max-w-2xl mx-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-3 py-4 px-6 rounded-2xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-morocco-red text-white shadow-lg shadow-morocco-red/20 scale-105'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-gray-800'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'calendar' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
              <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter uppercase">Tournament <span className="text-morocco-red">Schedule</span></h2>
              <select className="bg-[#1a1d24] border border-[#2a2d35] hover:border-[#e63946] text-[#8a8f9e] hover:text-white py-3 px-6 rounded-2xl text-xs font-black uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-white/10 shadow-lg cursor-pointer transition-all appearance-none pr-10 relative" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%238a8f9e'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundPosition: 'right 16px center', backgroundRepeat: 'no-repeat', backgroundSize: '16px' }}>
                <option className="bg-[#1a1d24] text-white">All Stages</option>
                <option className="bg-[#1a1d24] text-white">Group Stage</option>
                <option className="bg-[#1a1d24] text-white">Round of 16</option>
                <option className="bg-[#1a1d24] text-white">Quarter-Finals</option>
                <option className="bg-[#1a1d24] text-white">Semi-Finals</option>
                <option className="bg-[#1a1d24] text-white">Final</option>
              </select>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredMatches.map(match => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'groups' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-10 tracking-tighter uppercase">Group <span className="text-morocco-red">Standings</span></h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {groups.map(group => (
                <GroupTable key={group.id} group={group} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'news' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-10 tracking-tighter uppercase">Latest <span className="text-morocco-red">Updates</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {news.map(article => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tickets' && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">

            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 glass-morphism p-4 md:p-6 rounded-[2rem] shadow-2xl border-white/40 dark:border-white/5">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: 'All Matches' },
                  { id: 'morocco', label: 'Morocco Matches' },
                  { id: 'knockout', label: 'Knockout Stage' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setTicketCategory(tab.id)}
                    className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
                      ticketCategory === tab.id
                        ? 'bg-morocco-red text-white shadow-xl shadow-morocco-red/20 scale-105'
                        : 'bg-white/50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button className="group flex items-center gap-3 bg-morocco-gold text-white font-black text-xs uppercase tracking-widest px-8 py-4 rounded-xl transition-all shadow-xl shadow-morocco-gold/20 hover:scale-105 active:scale-95">
                <Bell className="w-5 h-5 animate-bounce group-hover:animate-none" />
                Set Ticket Alerts
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTickets.length > 0 ? filteredTickets.map(match => (
                <div key={match.id} className="flex flex-col gap-2">
                  <MatchCard match={match} />
                  <button className="w-full py-3 bg-morocco-red hover:bg-red-700 text-white font-black text-xs uppercase tracking-[0.2em] rounded-xl transition-all shadow-md flex justify-center items-center gap-2 group/btn">
                    PURCHASE TICKETS <span className="text-[10px] bg-black/20 px-2 py-0.5 rounded ml-2">FROM $60</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform ml-1" />
                  </button>
                </div>
              )) : (
                <div className="col-span-2 text-center py-20 glass-morphism rounded-[2rem] border-white/10">
                  <Ticket className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">No upcoming matches in this category</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <StadiumProximityPanel
        stadium={activeStadium}
        proximity={activeProximity}
        onClose={() => setProximityStadiumId(null)}
      />
    </div>
  );
}
