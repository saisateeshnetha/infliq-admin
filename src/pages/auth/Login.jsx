import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Zap, Lock, Mail, Loader2 } from 'lucide-react';
import { loginUser, clearAuthError } from '../../store/slices/authSlice';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, isAuthenticated, sessionExpired } = useSelector((state) => state.auth);
  const from = location.state?.from;
  const returnTo = from ? `${from.pathname}${from.search || ''}` : '/dashboard';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    dispatch(clearAuthError());
    if (isAuthenticated) {
      navigate(returnTo, { replace: true });
    }
  }, [dispatch, isAuthenticated, navigate, returnTo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(res)) {
      navigate(returnTo, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)] grid grid-cols-1 lg:grid-cols-[1.25fr_1px_0.95fr]">
      <section className="hidden lg:flex flex-col justify-between p-10">
        <div
          className="relative flex-1 rounded-[26px] overflow-hidden flex items-center px-14"
          style={{
            backgroundImage:
              'linear-gradient(146deg, rgb(0, 20, 135) 6.3%, rgb(112, 64, 189) 112.6%)',
          }}
        >
          <div className="relative z-10 max-w-lg text-white">
            <h1 className="text-5xl font-light leading-[1.15] tracking-tight">
              Connects in an <strong className="font-bold">instant</strong> across every{' '}
              <strong className="font-bold">community</strong>.
            </h1>
            <p className="mt-4 text-white/80 text-base">
              INFLIQ Admin Studio — manage creators, LiveKit streams, Pulse events, and subscription tiers.
            </p>
          </div>
        </div>
        <p className="text-center text-xs text-[var(--text-muted)] pt-5">
          2026 © INFLIQ — Connects in an instant.
        </p>
      </section>

      <div className="hidden lg:block border-s border-dashed border-[var(--border-default)]" />

      <section className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-[12px] bg-[#5f03ff] text-white flex items-center justify-center">
              <Zap className="w-5 h-5 fill-white" />
            </div>
            <div>
              <span className="font-bold text-xl tracking-tight">INFLIQ</span>
              <span className="block text-[11px] uppercase tracking-widest text-[#5f03ff] font-semibold">
                Admin Console
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Welcome back</h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Sign in to access your INFLIQ Admin workspace.
            </p>
          </div>

          {sessionExpired && !error && (
            <div className="p-3 rounded-[12px] bg-amber-500/10 text-amber-600 text-xs font-medium">
              Session expired. Please sign in again.
            </div>
          )}

          {error && (
            <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute start-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 ps-10 pe-4 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm focus:border-[#5f03ff] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Password
                </label>
                <Link to="/recover-password" className="text-xs text-[#5f03ff] hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute start-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 ps-10 pe-4 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm focus:border-[#5f03ff] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 infliq-btn-primary text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {loading ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <p className="text-center text-sm text-[var(--text-secondary)]">
            Need a new workspace?{' '}
            <Link to="/register" className="text-[#5f03ff] font-semibold hover:underline">
              Create Admin Account
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
