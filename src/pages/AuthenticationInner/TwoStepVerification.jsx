import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function TwoStepVerification() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md infliq-card p-7 text-center space-y-5">
        <div className="w-14 h-14 rounded-full bg-[var(--brand-subtle)] text-[#5f03ff] flex items-center justify-center mx-auto">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Verify Your Email</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Enter the 4-digit security code sent to your INFLIQ admin email.
          </p>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              defaultValue={i + 1}
              className="h-12 text-center text-lg font-bold rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)]"
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="w-full h-11 infliq-btn-primary text-sm font-semibold"
        >
          Confirm Code
        </button>
      </div>
    </div>
  );
}
