import { Link } from 'react-router-dom';
import { Globe, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer
      className="app-footer relative overflow-hidden"
      style={{
        background: '#080A0F',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >

      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, #C1272D 30%, #D4AF37 50%, #C1272D 70%, transparent 100%)',
        }}
      />

      <div
        className="absolute top-0 left-1/4 w-[500px] h-[300px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: 'rgba(193,39,45,0.04)' }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14 pt-20 pb-16">

          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <img
                src="/logo.png"
                alt="Yalla 30 Logo"
                className="w-10 h-10 object-contain rounded-xl transition-transform duration-300 group-hover:scale-105"
              />
              <span
                className="font-bold text-xl tracking-tight text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                YALLA <span className="gold-text-gradient">30</span>
              </span>
            </Link>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Inter', sans-serif" }}
            >
              Your official interactive guide to the 2030 World Cup in Morocco. Plan, explore, and experience the best of Moroccan hospitality.
            </p>


          </div>

          <div>
            <h3
              className="text-[11px] font-bold uppercase tracking-[0.22em] mb-8"
              style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'Inter', sans-serif" }}
            >
              Navigate
            </h3>
            <ul className="space-y-4">
              {[
                { to: '/matches', label: 'Match Schedule' },
                { to: '/tickets', label: 'Official Tickets' },
                { to: '/tourism', label: 'Discover Morocco' },
                { to: '/map', label: 'Interactive Map' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="group flex items-center gap-3 text-sm font-medium transition-colors duration-200"
                    style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Inter', sans-serif" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.85)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0 transition-all duration-200 group-hover:bg-red-500 group-hover:w-4"
                      style={{ background: 'rgba(255,255,255,0.15)' }}
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="text-[11px] font-bold uppercase tracking-[0.22em] mb-8"
              style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'Inter', sans-serif" }}
            >
              Contact
            </h3>
            <ul className="space-y-4">
              {[
                { icon: <MapPin size={14} />, text: 'Rabat, Morocco' },
                { icon: <Phone size={14} />, text: '+212 500 000 000' },
                { icon: <Mail size={14} />, text: 'support@yalla30.ma' },
              ].map(({ icon, text }, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(193,39,45,0.1)',
                      color: '#C1272D',
                      border: '1px solid rgba(193,39,45,0.2)',
                    }}
                  >
                    {icon}
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: 'rgba(255,255,255,0.45)', fontFamily: "'Inter', sans-serif" }}
                  >
                    {text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <div
                className="flex items-center gap-2 mb-3 text-[10px] font-bold uppercase tracking-widest"
                style={{ color: 'rgba(255,255,255,0.25)', fontFamily: "'Inter', sans-serif" }}
              >
                <Globe size={11} />
                Available Languages
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['🇬🇧 EN', '🇫🇷 FR', '🇲🇦 AR', '🇪🇸 ES', '🇩🇪 DE', '🇮🇹 IT', '🇵🇹 PT', '🇨🇳 ZH', '🇯🇵 JA', '🇷🇺 RU', '🇹🇷 TR'].map((l) => (
                  <span
                    key={l}
                    className="px-2 py-1 rounded-lg text-[10px] font-semibold"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      color: 'rgba(255,255,255,0.35)',
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="py-7 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p
            className="text-xs"
            style={{ color: 'rgba(255,255,255,0.25)', fontFamily: "'Inter', sans-serif" }}
          >
            🇲🇦 &copy; {new Date().getFullYear()} Yalla 30 — A concept project for Morocco 2030.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.25)', fontFamily: "'Inter', sans-serif" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.25)')}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
