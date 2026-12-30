import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { Star, CheckCircle, XCircle, Film, Loader2 } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { fetchVideos, updateVideoAsync } from '../store/slices/contentSlice';

export default function VideosPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const { videos, loading, error } = useSelector((state) => state.content);

  useEffect(() => {
    dispatch(fetchVideos());
  }, [dispatch]);

  const q = searchQuery.toLowerCase();
  const filtered = videos.filter(
    (v) =>
      !q ||
      String(v.title).toLowerCase().includes(q) ||
      String(v.creator).toLowerCase().includes(q) ||
      String(v.category).toLowerCase().includes(q)
  );

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Shorts & Vision Hub" />

      {error && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
          {error}
        </div>
      )}

      {loading && videos.length === 0 ? (
        <div className="infliq-card p-10 flex items-center justify-center text-xs text-[var(--text-muted)] gap-2">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading videos...
        </div>
      ) : filtered.length === 0 ? (
        <div className="infliq-card p-10 text-center text-xs text-[var(--text-muted)]">
          No videos found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {filtered.map((video) => (
            <div key={video.id} className="infliq-card p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-[8px] text-[11px] font-semibold ${
                      video.type !== 'Vision'
                        ? 'bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa]'
                        : 'bg-sky-500/10 text-sky-500'
                    }`}
                  >
                    {video.type}
                    {video.duration ? ` • ${video.duration}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(updateVideoAsync({ id: video.id, data: { isFeatured: !video.featured } }))
                    }
                    title="Toggle Featured"
                    className={`p-1 rounded ${
                      video.featured ? 'text-amber-500' : 'text-[var(--text-muted)] hover:text-amber-400'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${video.featured ? 'fill-amber-400' : ''}`} />
                  </button>
                </div>

                <div className="h-28 rounded-[12px] bg-[#110f24] text-white/80 flex items-center justify-center mb-3 overflow-hidden">
                  {video.thumbnailUrl ? (
                    <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover" />
                  ) : (
                    <Film className="w-8 h-8 opacity-75" />
                  )}
                </div>

                <h3 className="text-[14px] font-bold text-[var(--text-primary)] line-clamp-2">{video.title}</h3>
                <p className="text-[12px] text-[var(--text-secondary)] mt-1">
                  {video.creator} • {video.views} views
                </p>
                <p className="text-[11.5px] text-[var(--text-muted)] mt-0.5">Category: {video.category}</p>
              </div>

              <div className="pt-3 border-t border-[var(--border-default)] flex items-center justify-between">
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    video.status === 'Approved'
                      ? 'bg-emerald-500/10 text-emerald-500'
                      : video.status.toLowerCase().includes('pending')
                      ? 'bg-amber-500/10 text-amber-500'
                      : 'bg-rose-500/10 text-rose-500'
                  }`}
                >
                  {video.status}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(updateVideoAsync({ id: video.id, data: { reviewStatus: 'approved' } }))
                    }
                    className="p-1.5 rounded-[8px] hover:bg-emerald-500/10 text-emerald-500"
                    title="Approve"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(updateVideoAsync({ id: video.id, data: { reviewStatus: 'rejected' } }))
                    }
                    className="p-1.5 rounded-[8px] hover:bg-rose-500/10 text-rose-500"
                    title="Reject"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
