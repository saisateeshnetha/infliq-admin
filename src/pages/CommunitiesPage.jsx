import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { BadgeCheck, Globe2, Users } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { toggleCommunityVerified } from '../store/slices/contentSlice';

export default function CommunitiesPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const communities = useSelector((state) => state.content.communities);

  const q = searchQuery.toLowerCase();
  const filtered = communities.filter(
    (comm) =>
      !q ||
      comm.name.toLowerCase().includes(q) ||
      comm.category.toLowerCase().includes(q) ||
      comm.country.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Communities Directory" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((comm) => (
          <div key={comm.id} className="infliq-card p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="w-11 h-11 infliq-icon-badge shrink-0">
                  <Globe2 className="w-5 h-5" />
                </div>
                <button
                  type="button"
                  onClick={() => dispatch(toggleCommunityVerified(comm.id))}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                    comm.verified
                      ? 'bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa]'
                      : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <BadgeCheck className="w-3.5 h-3.5" />
                  {comm.verified ? 'Verified' : 'Verify'}
                </button>
              </div>

              <h3 className="text-[15px] font-bold text-[var(--text-primary)] mt-4">{comm.name}</h3>
              <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
                {comm.category} • {comm.country}
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--border-default)] flex items-center justify-between text-[12.5px] text-[var(--text-muted)]">
              <span className="flex items-center gap-1 font-medium text-[var(--text-primary)]">
                <Users className="w-4 h-4 text-[#5f03ff] dark:text-[#a78bfa]" /> {comm.members} members
              </span>
              <span>{comm.postsToday} posts today</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
