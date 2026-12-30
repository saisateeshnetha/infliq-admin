import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { BadgeCheck, Globe2, Users, Loader2 } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { fetchCommunities, toggleCommunityVerifiedAsync } from '../store/slices/contentSlice';

export default function CommunitiesPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const { communities, loading, error } = useSelector((state) => state.content);

  useEffect(() => {
    dispatch(fetchCommunities());
  }, [dispatch]);

  const q = searchQuery.toLowerCase();
  const filtered = communities.filter(
    (comm) =>
      !q ||
      String(comm.name).toLowerCase().includes(q) ||
      String(comm.category).toLowerCase().includes(q) ||
      String(comm.country).toLowerCase().includes(q)
  );

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Communities Directory" />

      {error && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
          {error}
        </div>
      )}

      {loading && communities.length === 0 ? (
        <div className="infliq-card p-10 flex items-center justify-center text-xs text-[var(--text-muted)] gap-2">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading communities...
        </div>
      ) : filtered.length === 0 ? (
        <div className="infliq-card p-10 text-center text-xs text-[var(--text-muted)]">
          No communities found.
        </div>
      ) : (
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
                    onClick={() =>
                      dispatch(
                        toggleCommunityVerifiedAsync({ id: comm.id, verified: !comm.verified })
                      )
                    }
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
                  {[comm.category, comm.country].filter(Boolean).join(' • ')}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-default)] flex items-center justify-between text-[12.5px] text-[var(--text-muted)]">
                <span className="flex items-center gap-1 font-medium text-[var(--text-primary)]">
                  <Users className="w-4 h-4 text-[#5f03ff] dark:text-[#a78bfa]" /> {comm.members} {Number(comm.members) === 1 ? 'member' : 'members'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
