import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Loader2 } from 'lucide-react';
import { bootstrapAdmin, registerUser } from '../../store/slices/authSlice';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [isBootstrap, setIsBootstrap] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const action = isBootstrap
      ? bootstrapAdmin({ name, email, password })
      : registerUser({ name, email, password });
    const res = await dispatch(action);
    if (bootstrapAdmin.fulfilled.match(res) || registerUser.fulfilled.match(res)) {
      navigate(res.payload?.accessToken ? '/dashboard' : '/login', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)] flex items-center justify-center p-4">
      <div className="w-full max-w-md infliq-card p-7 space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[12px] bg-[#5f03ff] text-white flex items-center justify-center">
            <Zap className="w-4 h-4 fill-white" />
          </div>
          <span className="font-bold text-lg">
            {isBootstrap ? 'Bootstrap Super Admin' : 'INFLIQ Admin Registration'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-[12px] bg-[var(--surface-subtle)]">
          <button
            type="button"
            onClick={() => setIsBootstrap(false)}
            className={`py-1.5 rounded-[10px] text-xs font-semibold transition-colors ${
              !isBootstrap ? 'bg-[#5f03ff] text-white' : 'text-[var(--text-secondary)]'
            }`}
          >
            Register Workspace
          </button>
          <button
            type="button"
            onClick={() => setIsBootstrap(true)}
            className={`py-1.5 rounded-[10px] text-xs font-semibold transition-colors ${
              isBootstrap ? 'bg-[#5f03ff] text-white' : 'text-[var(--text-secondary)]'
            }`}
          >
            Initial Bootstrap
          </button>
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
            placeholder={isBootstrap ? 'Super Admin Name' : 'Workspace / Admin Name'}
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
            {isBootstrap ? 'Create Super Admin' : 'Register Workspace'}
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
