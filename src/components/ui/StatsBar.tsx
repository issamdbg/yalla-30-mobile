import { Users, Tent as StadiumIcon, Map, Globe } from 'lucide-react';

const stats = [
  { icon: <Users className="w-5 h-5" />, value: '2.5M+', label: 'Fans Expected', accent: '#C1272D' },
  { icon: <StadiumIcon className="w-5 h-5" />, value: '6', label: 'Host Stadiums', accent: '#D4AF37' },
  { icon: <Globe className="w-5 h-5" />, value: '100+', label: 'Nations Represented', accent: '#C1272D' },
  { icon: <Map className="w-5 h-5" />, value: '12+', label: 'Cultural Sites', accent: '#D4AF37' },
];

export function StatsBar() {
  return (
    <div
      className="relative"
      style={{ background: '#0E1117', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative py-10 px-8 transition-all duration-300"
              style={{
                borderRight: index < stats.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              }}
            >

              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(ellipse at center, ${stat.accent}08 0%, transparent 70%)` }}
              />

              <div
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{
                  background: `${stat.accent}14`,
                  color: stat.accent,
                  border: `1px solid ${stat.accent}22`,
                }}
              >
                {stat.icon}
              </div>

              <div
                className="text-4xl font-bold tracking-tight text-white mb-1.5 stat-shimmer"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {stat.value}
              </div>

              <div
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Inter', sans-serif" }}
              >
                {stat.label}
              </div>

              <div
                className="absolute bottom-0 left-8 right-8 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${stat.accent}, transparent)` }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
