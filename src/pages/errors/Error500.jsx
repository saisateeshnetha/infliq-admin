import { Link } from 'react-router-dom';

export default function Error500() {
  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)] flex items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-4">
        <div className="text-7xl font-black text-rose-500">500</div>
        <h1 className="text-2xl font-bold">Internal Server Error</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Something went wrong on our edge servers. Please try again shortly.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex items-center justify-center px-6 py-2.5 infliq-btn-primary text-sm font-semibold"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
