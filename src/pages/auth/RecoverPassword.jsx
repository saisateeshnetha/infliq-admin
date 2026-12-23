import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Zap, CheckCircle2, Loader2 } from 'lucide-react';
import { forgetPassword } from '../../store/slices/authSlice';

export default function RecoverPassword() {
  const dispatch = useDispatch();
  const { loading, resetMessage, error } = useSelector((state) => state.auth);
  const [email, setEmail] = useState('admin@infliq.app');

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(forgetPassword({ email }));
  };

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)] flex items-center justify-center p-4">
      <div className="w-full max-w-md infliq-card p-7 space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[12px] bg-[#5f03ff] text-white flex items-center justify-center">
            <Zap className="w-4 h-4 fill-white" />
          </div>
          <span className="font-bold text-lg">Reset Password</span>
        </div>

        {error && (
          <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
            {error}
          </div>
        )}

        {resetMessage ? (
          <div className="p-4 rounded-[12px] bg-emerald-500/10 text-emerald-600 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{resetMessage}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-[var(--text-secondary)]">
              Enter your admin email and we will send you a recovery link.
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@infliq.app"
              className="w-full h-11 px-4 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 infliq-btn-primary text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Send Recovery Link
            </button>
          </form>
        )}

        <p className="text-center text-sm text-[var(--text-secondary)]">
          <Link to="/login" className="text-[#5f03ff] font-semibold hover:underline">
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
