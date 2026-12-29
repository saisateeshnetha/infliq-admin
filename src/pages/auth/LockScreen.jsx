import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Lock, Loader2 } from 'lucide-react';
import { unlockSession } from '../../store/slices/authSlice';

export default function LockScreen() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { adminUser, loading, error } = useSelector((state) => state.auth);
  const [password, setPassword] = useState('');

  const handleUnlock = async (e) => {
    e.preventDefault();
    const res = await dispatch(unlockSession({ password }));
    if (unlockSession.fulfilled.match(res)) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)] flex items-center justify-center p-4">
      <div className="w-full max-w-sm infliq-card p-7 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#5f03ff] text-white font-bold text-xl flex items-center justify-center mx-auto">
          {adminUser.avatar || 'AD'}
        </div>
        <div>
          <h1 className="text-lg font-bold">{adminUser.name || 'Admin'}</h1>
          <p className="text-xs text-[var(--text-muted)]">Session Locked</p>
        </div>

        {error && (
          <div className="p-2.5 rounded-[10px] bg-rose-500/10 text-rose-500 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleUnlock} className="space-y-3.5 text-start">
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password to unlock"
            className="w-full h-11 px-4 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 infliq-btn-primary text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            Unlock Session
          </button>
        </form>
      </div>
    </div>
  );
}
