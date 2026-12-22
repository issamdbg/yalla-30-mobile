import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, ArrowRight, ShoppingBag, Heart, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { CurrencyExchange } from './CurrencyExchange';
import { auth } from '../../lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { CartDrawer } from './CartDrawer';
import { tapFeedback } from '../../lib/haptics';

export function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [imageError, setImageError] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const { wishlistCount } = useWishlist();

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setImageError(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    if (location.pathname === path) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/matches', label: t('nav.matches') },
    { path: '/tourism', label: t('nav.tourism') },
    { path: '/store', label: t('nav.store') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav
        className="app-nav fixed w-full z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? 'rgba(8, 10, 15, 0.95)'
            : 'rgba(8, 10, 15, 0.7)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >

        <div
          className="absolute bottom-0 left-0 right-0 h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(193,39,45,0.5) 30%, rgba(193,39,45,0.5) 70%, transparent 100%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-3 sm:px-8 lg:px-10">
          <div className="flex justify-between items-center h-[68px]">

            <Link
              to="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="flex items-center gap-2 sm:gap-3 group shrink-0"
            >
              <div className="relative">
                <img
                  src="/logo.png"
                  alt="Yalla 30 Logo"
                  className="w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-xl transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute -inset-0.5 rounded-xl bg-morocco-red/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span
                className="font-display font-bold text-lg sm:text-xl text-white tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                YALLA{' '}
                <span className="gold-text-gradient">30</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={(e) => handleLinkClick(e, path)}
                  className="relative text-sm font-medium transition-all duration-200 group"
                  style={{
                    color: isActive(path)
                      ? 'rgba(255,255,255,0.95)'
                      : 'rgba(255,255,255,0.5)',
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {label}
                  {isActive(path) && (
                    <span
                      className="absolute -bottom-[22px] left-0 right-0 h-[2px] rounded-full"
                      style={{ background: '#C1272D' }}
                    />
                  )}
                  <span
                    className="absolute -bottom-[22px] left-0 right-0 h-[1px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'rgba(255,255,255,0.15)' }}
                  />
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-4">
                <CurrencyExchange />
                <LanguageSwitcher />
                
                <button 
                  onClick={() => setIsCartOpen(true)}
                  className="relative p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all group"
                >
                  <ShoppingBag size={20} />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-morocco-red text-[10px] font-bold text-white ring-2 ring-[#080a0f] animate-in zoom-in duration-300">
                      {totalItems}
                    </span>
                  )}
                </button>
                <Link
                  to="/wishlist"
                  className="relative p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all"
                >
                  <Heart size={20} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-morocco-gold text-[10px] font-bold text-gray-900 ring-2 ring-[#080a0f]">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
              </div>

              {user ? (
                <div className="flex items-center gap-4">
                  <div
                    className="h-8 w-px"
                    style={{ background: 'rgba(255,255,255,0.08)' }}
                  />
                  <Link to="/profile" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-xl overflow-hidden bg-white/10 border border-white/10 flex items-center justify-center group-hover:border-white/20 transition-colors">
                      {user.photoURL && !imageError
                        ? <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" referrerPolicy="no-referrer" onError={() => setImageError(true)} />
                        : <User size={14} className="text-gray-400" />
                      }
                    </div>
                    <div className="flex flex-col">
                      <span
                        className="text-sm font-semibold text-white truncate max-w-[100px] group-hover:text-morocco-red transition-colors"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {user.displayName || user.email?.split('@')[0]}
                      </span>
                    </div>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-[11px] font-bold uppercase tracking-widest rounded-xl transition-all duration-200"
                    style={{
                      color: 'rgba(255,255,255,0.6)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      background: 'rgba(255,255,255,0.04)',
                    }}
                  >
                    Log Out
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    to="/login"
                    className="text-sm font-semibold transition-colors duration-200"
                    style={{
                      color: 'rgba(255,255,255,0.55)',
                      fontFamily: "'Inter', sans-serif",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.9)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                  >
                    Log In
                  </Link>
                  <Link to="/signup" className="btn-primary" style={{ padding: '9px 22px', fontSize: '13px' }}>
                    Get Started
                    <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>

            <div className="flex items-center md:hidden gap-1.5 sm:gap-3">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 rounded-xl text-white/70 hover:text-white bg-white/5 border border-white/10 transition-all"
                aria-label="Open cart"
              >
                <ShoppingBag size={18} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-morocco-red text-[9px] font-bold text-white">
                    {totalItems}
                  </span>
                )}
              </button>
              <CurrencyExchange />
              <LanguageSwitcher />
              <button
                onClick={() => {
                  void tapFeedback('light');
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                }}
                className="p-2 rounded-xl transition-all"
                style={{
                  color: 'rgba(255,255,255,0.7)',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div
            className="md:hidden"
            style={{
              background: 'rgba(8, 10, 15, 0.98)',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              backdropFilter: 'blur(24px)',
            }}
          >
            <div className="px-5 py-6 space-y-1">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={(e) => {
                    handleLinkClick(e, path);
                    setIsMobileMenuOpen(false);
                  }}
                  className="block px-4 py-3 rounded-xl text-[15px] font-semibold transition-all duration-200"
                  style={{
                    color: isActive(path) ? '#fff' : 'rgba(255,255,255,0.5)',
                    background: isActive(path) ? 'rgba(193,39,45,0.12)' : 'transparent',
                    borderLeft: isActive(path) ? '2px solid #C1272D' : '2px solid transparent',
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {label}
                </Link>
              ))}
              <div
                className="pt-4 mt-4 flex flex-col gap-2"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
              >
                {user ? (
                  <>
                    <p
                      className="px-4 py-2 text-xs font-bold uppercase tracking-widest"
                      style={{ color: 'rgba(255,255,255,0.35)' }}
                    >
                      Signed in as{' '}
                      <span style={{ color: '#C1272D' }}>
                        {user.displayName || user.email}
                      </span>
                    </p>
                    <button
                      onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                      className="w-full text-center px-4 py-3.5 text-sm font-bold text-white rounded-xl"
                      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
                    >
                      Log Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full text-center px-4 py-3.5 text-sm font-semibold rounded-xl"
                      style={{
                        color: 'rgba(255,255,255,0.7)',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      Log In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="btn-primary"
                      style={{ textAlign: 'center', justifyContent: 'center' }}
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
