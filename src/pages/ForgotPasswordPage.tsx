import { useState } from 'react';
import { Link } from 'react-router-dom';
import { auth } from '../lib/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';
import { Mail, ArrowLeft, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) { setError('Authentication service unavailable.'); return; }
    setError(''); setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess(true);
    } catch (err: any) {
      const code = err.code || '';
      if (code.includes('user-not-found')) {
        setError('No account found with this email address.');
      } else if (code.includes('invalid-email')) {
        setError('Please enter a valid email address.');
      } else {
        setError(err.message || 'Failed to send reset email.');
      }
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=2000&auto=format&fit=crop" alt="" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-950/95 to-morocco-red/5" />
      </div>
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-morocco-red/10 rounded-full blur-[120px]" />

      <div className="relative z-10 w-full max-w-md">
        <div className="flex items-center justify-center gap-3 mb-10">
          <img src="/logo.png" alt="Yalla 30" className="w-10 h-10 rounded-xl" />
          <span className="font-black text-2xl tracking-tighter text-white">YALLA <span className="text-morocco-red">30</span></span>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          {!success ? (
            <>
              <div className="w-14 h-14 rounded-2xl bg-morocco-red/10 border border-morocco-red/20 flex items-center justify-center mb-6">
                <Mail className="w-7 h-7 text-morocco-red" />
              </div>
              <h1 className="text-3xl font-black text-white mb-2 tracking-tight">Reset Password</h1>
              <p className="text-gray-400 text-sm font-medium mb-8">Enter your email and we'll send you a link to reset your password.</p>

              {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-sm font-semibold animate-in fade-in">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-morocco-red/50 focus:border-morocco-red/50 transition-all font-medium text-sm"
                      placeholder="name@example.com" required
                    />
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="w-full py-4 bg-morocco-red hover:bg-red-700 disabled:bg-gray-700 text-white font-black text-sm uppercase tracking-widest rounded-2xl transition-all shadow-xl shadow-morocco-red/20 flex items-center justify-center gap-2 active:scale-95"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Reset Link'}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <h2 className="text-2xl font-black text-white mb-3">Check your inbox!</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                We've sent a password reset link to <span className="text-white font-bold">{email}</span>. 
                Check your spam folder if you don't see it within a few minutes.
              </p>
              <button onClick={() => { setSuccess(false); setEmail(''); }}
                className="text-sm font-bold text-gray-400 hover:text-white transition-colors"
              >
                Try another email
              </button>
            </div>
          )}

          <Link to="/login" className="flex items-center justify-center gap-2 mt-8 text-sm text-gray-500 font-bold hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
