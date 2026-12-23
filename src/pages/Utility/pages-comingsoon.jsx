import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function PagesComingsoon() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <div className="max-w-lg infliq-card p-8 space-y-4">
        <div className="w-14 h-14 rounded-full bg-[var(--brand-subtle)] text-[#5f03ff] flex items-center justify-center mx-auto">
          <Sparkles className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-bold">INFLIQ AI Studio — Coming Soon</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Next-generation creator analytics and automated spatial moderation launching soon.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex px-6 py-2.5 infliq-btn-primary text-sm font-semibold"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
