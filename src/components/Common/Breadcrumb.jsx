import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ title, breadcrumbItem }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
      <h1 className="text-[19px] font-bold tracking-tight text-[var(--text-primary)]">
        {breadcrumbItem || title}
      </h1>
      <nav className="flex items-center gap-1.5 text-[13px] text-[var(--text-muted)]" aria-label="Breadcrumb">
        <Link to="/dashboard" className="hover:text-[#5f03ff] dark:hover:text-[#a78bfa] transition-colors">
          {title}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 infliq-flip-rtl" />
        <span className="text-[var(--text-primary)] font-medium">{breadcrumbItem || title}</span>
      </nav>
    </div>
  );
}
