import { ArrowRight, Trophy, MapPin, Calendar, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HeroSection() {
  return (
    <div className="app-hero relative min-h-screen flex items-center overflow-hidden -mt-20" style={{ background: '#080A0F' }}>

      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
          style={{ opacity: 0.65, filter: 'brightness(1.4) contrast(1.05)' }}
        >
          <source src="/Morocco_cinematic.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to right, rgba(8,10,15,0.98) 0%, rgba(8,10,15,0.7) 55%, rgba(8,10,15,0.4) 100%)'
        }} />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(8,10,15,1) 0%, transparent 40%)'
        }} />
      </div>

      <div
        className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: 'rgba(193,39,45,0.12)', animation: 'float 7s ease-in-out infinite' }}
      />
      <div
        className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(212,175,55,0.06)', animation: 'float 9s ease-in-out infinite reverse' }}
      />

      <div className="absolute inset-0 grid-texture opacity-100 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-24">
        <div className="grid lg:grid-cols-[1fr_auto] gap-16 lg:gap-24 items-center">

          <div className="max-w-3xl">

            <div className="section-label mb-8" style={{ animationDelay: '0s', animation: 'reveal-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both' }}>
              The Kingdom Awaits · Morocco 2030
            </div>

            <h1
              className="font-display font-bold leading-[0.9] tracking-tight mb-8"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(3.5rem, 9vw, 8rem)',
                color: 'rgba(255,255,255,0.95)',
                animation: 'reveal-up 0.9s 0.1s cubic-bezier(0.16, 1, 0.3, 1) both',
              }}
            >
              MOROCCO
              <br />
              <span className="gold-text-gradient text-glow-gold">YALLA 30</span>
            </h1>

            <p
              className="text-lg leading-relaxed mb-12 max-w-xl"
              style={{
                color: 'rgba(255,255,255,0.45)',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                animation: 'reveal-up 0.9s 0.2s cubic-bezier(0.16, 1, 0.3, 1) both',
              }}
            >
              Experience the first ever tri-continental World Cup. Plan your journey across six spectacular Moroccan cities.
            </p>

            <div
              className="flex flex-wrap gap-4"
              style={{ animation: 'reveal-up 0.9s 0.3s cubic-bezier(0.16, 1, 0.3, 1) both' }}
            >
              <Link to="/tickets" className="btn-primary">
                Book Tickets
                <ArrowRight size={16} />
              </Link>
              <Link to="/tourism" className="btn-ghost">
                Explore Morocco
              </Link>
            </div>

            <div
              className="flex flex-wrap items-center gap-3 mt-14"
              style={{ animation: 'reveal-up 0.9s 0.4s cubic-bezier(0.16, 1, 0.3, 1) both' }}
            >
              {[
                { icon: <MapPin size={12} />, value: '6', label: 'Host Cities' },
                { icon: <Trophy size={12} />, value: '48', label: 'Nations' },
                { icon: <Calendar size={12} />, value: '104', label: 'Matches' },
                { icon: <Globe size={12} />, value: '3', label: 'Continents' },
              ].map((stat, i) => (
                <div key={i}>
                  <div
                    className="flex items-center gap-2 px-4 py-2 rounded-full"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      backdropFilter: 'blur(8px)',
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    <span style={{ color: '#D4AF37' }}>{stat.icon}</span>
                    <span className="text-white font-bold text-sm">{stat.value}</span>
                    <span className="text-[11px] font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="hidden xl:flex flex-col gap-4 min-w-[220px]"
            style={{ animation: 'reveal-up 0.9s 0.45s cubic-bezier(0.16, 1, 0.3, 1) both' }}
          >
            {[
              {
                label: 'Opening Ceremony',
                value: 'Jun 8, 2030',
                accent: '#D4AF37',
              },
              {
                label: 'Host Country',
                value: 'Morocco',
                accent: '#C1272D',
              },
              {
                label: 'Participating Teams',
                value: '48 Nations',
                accent: '#D4AF37',
              },
              {
                label: 'Global Audience',
                value: '5B+ Viewers',
                accent: '#C1272D',
              },
            ].map((card, i) => (
              <div
                key={i}
                className="surface-card px-5 py-4 flex flex-col gap-1"
                style={{
                  borderLeft: `2px solid ${card.accent}`,
                  borderRadius: '16px',
                  minWidth: '200px',
                }}
              >
                <span
                  className="text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Inter', sans-serif" }}
                >
                  {card.label}
                </span>
                <span
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {card.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #080A0F, transparent)' }}
      />
    </div>
  );
}
