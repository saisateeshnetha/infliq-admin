import { Link } from 'react-router-dom';
import { Wrench } from 'lucide-react';

export default function PagesMaintenance() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <div className="max-w-lg infliq-card p-8 space-y-4">
        <div className="w-14 h-14 rounded-full bg-[var(--brand-subtle)] text-[#5f03ff] flex items-center justify-center mx-auto">
          <Wrench className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-bold">Site is Under Maintenance</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          INFLIQ edge nodes are undergoing scheduled upgrades. We will be back shortly.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex px-6 py-2.5 infliq-btn-primary text-sm font-semibold"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
