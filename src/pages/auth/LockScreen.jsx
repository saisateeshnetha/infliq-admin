import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';

export default function LockScreen() {
  const navigate = useNavigate();
  const { adminUser } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)] flex items-center justify-center p-4">
      <div className="w-full max-w-sm infliq-card p-7 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#5f03ff] text-white font-bold text-xl flex items-center justify-center mx-auto">
          {adminUser.avatar}
        </div>
        <div>
          <h1 className="text-lg font-bold">{adminUser.name}</h1>
          <p className="text-xs text-[var(--text-muted)]">Session Locked</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate('/dashboard');
          }}
          className="space-y-3.5 text-start"
        >
          <input
            type="password"
            required
            placeholder="Enter password to unlock"
            className="w-full h-11 px-4 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
          />
          <button
            type="submit"
            className="w-full h-11 infliq-btn-primary text-sm font-semibold flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" /> Unlock Session
          </button>
        </form>
      </div>
    </div>
  );
}
