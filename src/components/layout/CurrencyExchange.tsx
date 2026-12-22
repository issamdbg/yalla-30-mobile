import { useState, useEffect, useRef } from 'react';
import { TrendingUp, ChevronDown, ArrowLeftRight, X } from 'lucide-react';

const CURRENCIES = ['USD', 'EUR', 'MAD', 'GBP', 'JPY', 'AED', 'SAR', 'CAD', 'CHF', 'CNY'];

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$', EUR: '€', MAD: 'MAD', GBP: '£', JPY: '¥',
  AED: 'د.إ', SAR: '﷼', CAD: 'C$', CHF: 'CHF', CNY: '¥',
};

export function CurrencyExchange() {
  const [isOpen, setIsOpen] = useState(false);
  const [rates, setRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState('1');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('MAD');
  const [result, setResult] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    fetch(`https://open.er-api.com/v6/latest/${from}`)
      .then(r => r.json())
      .then(data => {
        if (data.rates) setRates(data.rates);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [isOpen, from]);

  useEffect(() => {
    const parsed = parseFloat(amount);
    if (!isNaN(parsed) && rates[to]) {
      setResult(parsed * rates[to]);
    } else {
      setResult(null);
    }
  }, [amount, from, to, rates]);

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const rate = rates[to];

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setIsOpen(prev => !prev)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 12px',
          borderRadius: '10px',
          border: '1px solid rgba(255,255,255,0.10)',
          background: isOpen ? 'rgba(193,39,45,0.15)' : 'rgba(255,255,255,0.04)',
          color: isOpen ? '#fff' : 'rgba(255,255,255,0.65)',
          cursor: 'pointer',
          transition: 'all 0.2s',
          fontFamily: "'Inter', sans-serif",
          fontSize: '13px',
          fontWeight: 600,
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={e => {
          if (!isOpen) {
            (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)';
            (e.currentTarget as HTMLElement).style.color = '#fff';
          }
        }}
        onMouseLeave={e => {
          if (!isOpen) {
            (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
            (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.65)';
          }
        }}
      >
        <TrendingUp size={14} />
        <span className="currency-label">Exchange</span>
        <ChevronDown
          size={12}
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s',
            opacity: 0.6,
          }}
        />
      </button>

      {isOpen && (
        <div
          className="currency-menu"
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            right: 0,
            width: '300px',
            background: 'rgba(10, 12, 18, 0.97)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '16px',
            boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(193,39,45,0.12)',
            zIndex: 999,
            overflow: 'hidden',
            animation: 'fadeInDown 0.18s ease',
          }}
        >
          <div
            style={{
              padding: '14px 16px 10px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'linear-gradient(135deg, rgba(193,39,45,0.12), rgba(0,0,0,0))',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={15} color="#C1272D" />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '14px', color: '#fff' }}>
                Currency Exchange
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: '2px' }}
            >
              <X size={14} />
            </button>
          </div>

          <div style={{ padding: '14px 16px' }}>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: "'Inter', sans-serif" }}>
                Amount
              </label>
              <input
                type="number"
                min="0"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '15px',
                  fontWeight: 700,
                  fontFamily: "'Space Grotesk', sans-serif",
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'border-color 0.2s',
                }}
                onFocus={e => (e.currentTarget.style.borderColor = 'rgba(193,39,45,0.5)')}
                onBlur={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)')}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', marginBottom: '14px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: "'Inter', sans-serif" }}>
                  From
                </label>
                <select
                  value={from}
                  onChange={e => setFrom(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '9px 10px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.09)',
                    borderRadius: '10px',
                    color: '#fff',
                    fontSize: '13px',
                    fontWeight: 600,
                    fontFamily: "'Inter', sans-serif",
                    outline: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {CURRENCIES.map(c => (
                    <option key={c} value={c} style={{ background: '#0d0f16' }}>{c}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={swap}
                style={{
                  padding: '9px',
                  background: 'rgba(193,39,45,0.12)',
                  border: '1px solid rgba(193,39,45,0.25)',
                  borderRadius: '10px',
                  color: '#C1272D',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(193,39,45,0.22)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'rgba(193,39,45,0.12)')}
              >
                <ArrowLeftRight size={14} />
              </button>

              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: "'Inter', sans-serif" }}>
                  To
                </label>
                <select
                  value={to}
                  onChange={e => setTo(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '9px 10px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.09)',
                    borderRadius: '10px',
                    color: '#fff',
                    fontSize: '13px',
                    fontWeight: 600,
                    fontFamily: "'Inter', sans-serif",
                    outline: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {CURRENCIES.map(c => (
                    <option key={c} value={c} style={{ background: '#0d0f16' }}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div
              style={{
                padding: '12px 14px',
                background: loading
                  ? 'rgba(255,255,255,0.03)'
                  : result !== null
                  ? 'linear-gradient(135deg, rgba(193,39,45,0.12), rgba(0,0,0,0))'
                  : 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(193,39,45,0.18)',
                borderRadius: '12px',
                minHeight: '62px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              {loading ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '14px', height: '14px', borderRadius: '50%',
                    border: '2px solid rgba(193,39,45,0.3)',
                    borderTopColor: '#C1272D',
                    animation: 'spin 0.7s linear infinite',
                  }} />
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontFamily: "'Inter', sans-serif" }}>
                    Fetching live rates…
                  </span>
                </div>
              ) : result !== null ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                    <span style={{ fontSize: '22px', fontWeight: 800, color: '#fff', fontFamily: "'Space Grotesk', sans-serif" }}>
                      {CURRENCY_SYMBOLS[to]}{result.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                    </span>
                    <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', fontFamily: "'Inter', sans-serif" }}>{to}</span>
                  </div>
                  {rate && (
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginTop: '2px', fontFamily: "'Inter', sans-serif" }}>
                      1 {from} = {rate.toFixed(4)} {to}
                    </span>
                  )}
                </>
              ) : (
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', fontFamily: "'Inter', sans-serif" }}>
                  Enter an amount to convert
                </span>
              )}
            </div>

          </div>

          <style>{`
            @keyframes fadeInDown {
              from { opacity: 0; transform: translateY(-6px); }
              to   { opacity: 1; transform: translateY(0); }
            }
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
