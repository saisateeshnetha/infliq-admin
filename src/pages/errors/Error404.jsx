import { Link } from 'react-router-dom';

export default function Error404() {
  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)] flex items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-4">
        <div className="text-7xl font-black text-[#5f03ff]">404</div>
        <h1 className="text-2xl font-bold">Page Not Found</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          The requested INFLIQ Admin route does not exist or has been moved.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex items-center justify-center px-6 py-2.5 infliq-btn-primary text-sm font-semibold"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
