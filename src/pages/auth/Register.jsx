import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Loader2 } from 'lucide-react';
import { registerUser } from '../../store/slices/authSlice';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(registerUser({ name, email, password }));
    if (registerUser.fulfilled.match(res)) {
      navigate('/dashboard', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)] flex items-center justify-center p-4">
      <div className="w-full max-w-md infliq-card p-7 space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[12px] bg-[#5f03ff] text-white flex items-center justify-center">
            <Zap className="w-4 h-4 fill-white" />
          </div>
          <span className="font-bold text-lg">INFLIQ Admin Registration</span>
        </div>

        {error && (
          <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <input
            type="text"
            required
            placeholder="Workspace / Admin Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-11 px-4 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
          />
          <input
            type="email"
            required
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-11 px-4 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-11 px-4 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 infliq-btn-primary text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Register Workspace
          </button>
        </form>

        <p className="text-center text-sm text-[var(--text-secondary)]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#5f03ff] font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
