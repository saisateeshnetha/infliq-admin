import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { Check, Flag, Trash2, Heart, MessageSquare, Loader2, X } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { formatDateTime, titleCase } from '../helpers/normalize';
import { fetchUsers } from '../store/slices/usersSlice';
import {
  fetchPosts,
  moderatePostAsync,
  removePostAsync,
  fetchReports,
  resolveReportAsync,
} from '../store/slices/contentSlice';

export default function ModerationPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const { posts, reports, loading, error } = useSelector((state) => state.content);
  const [activeTab, setActiveTab] = useState('posts');
  const [filter, setFilter] = useState('All');
  const [focusedPostId, setFocusedPostId] = useState(null);
  const { items: users } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchPosts(filter.toLowerCase()));
  }, [dispatch, filter]);

  useEffect(() => {
    dispatch(fetchReports());
    dispatch(fetchUsers()); // reports only carry user ids
  }, [dispatch]);

  const userLabel = (id) => {
    const user = users.find((u) => u.id === id);
    return user ? user.handle || user.name : id || 'Unknown';
  };

  const openPost = (id) => {
    setFilter('All');
    setFocusedPostId(id);
    setActiveTab('posts');
  };

  const filtered = posts.filter((p) => {
    if (focusedPostId) return p.id === focusedPostId;
    const matchesStatus =
      filter === 'All' || String(p.status).toLowerCase() === filter.toLowerCase();
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      String(p.title).toLowerCase().includes(q) ||
      String(p.author).toLowerCase().includes(q) ||
      String(p.module).toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Feed, Buzz & Stories Moderation" />

      {error && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('posts')}
          className={`px-4 py-2 rounded-[10px] text-[13px] font-semibold transition-colors ${
            activeTab === 'posts'
              ? 'bg-[#5f03ff] text-white'
              : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          Posts Queue ({posts.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('reports');
            setFilter('All'); // reported posts are looked up in the full queue
            setFocusedPostId(null);
          }}
          className={`px-4 py-2 rounded-[10px] text-[13px] font-semibold transition-colors ${
            activeTab === 'reports'
              ? 'bg-[#5f03ff] text-white'
              : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          Abuse Reports ({reports.length})
        </button>
      </div>

      {activeTab === 'posts' ? (
        <div className="infliq-card p-5">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {['All', 'Published', 'Flagged', 'Removed'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setFilter(tab);
                  setFocusedPostId(null);
                }}
                className={`px-3.5 py-1.5 rounded-[10px] text-[12.5px] font-medium transition-colors ${
                  filter === tab
                    ? 'bg-[#5f03ff] text-white'
                    : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab}
              </button>
            ))}
            {focusedPostId && (
              <button
                type="button"
                onClick={() => setFocusedPostId(null)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[10px] bg-rose-500/10 text-rose-500 text-[12.5px] font-medium"
              >
                Showing reported post <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse min-w-[740px]">
              <thead>
                <tr className="bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-[12.5px] font-semibold border-y border-[var(--border-default)]">
                  <th className="py-3 px-4">Post / Caption</th>
                  <th className="py-3 px-4">Module</th>
                  <th className="py-3 px-4">Author</th>
                  <th className="py-3 px-4">Engagement</th>
                  <th className="py-3 px-4">Reports</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-end">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)] text-[13px]">
                {loading && posts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" /> Loading moderation queue...
                      </span>
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-xs text-[var(--text-muted)]">
                      No posts in this queue.
                    </td>
                  </tr>
                ) : (
                  filtered.map((post) => (
                    <tr key={post.id} className="hover:bg-[var(--surface-subtle)]/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[var(--text-primary)]">{post.title}</div>
                        <div className="text-[11.5px] text-[var(--text-muted)]">
                          {post.id} • Layout: {post.layout} {post.createdAt ? `• ${post.createdAt}` : ''}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-[8px] bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa] text-[11.5px] font-medium">
                          {post.module}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[var(--text-primary)]">{post.author}</td>
                      <td className="py-3 px-4 text-[var(--text-secondary)]">
                        <div className="flex items-center gap-3 text-[12px]">
                          <span className="flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5 text-rose-500" /> {post.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="w-3.5 h-3.5 text-sky-500" /> {post.comments}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={post.reports > 0 ? 'text-rose-500 font-semibold' : 'text-[var(--text-muted)]'}>
                          {post.reports}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                            post.status === 'Published'
                              ? 'bg-emerald-500/10 text-emerald-500'
                              : post.status === 'Flagged'
                              ? 'bg-amber-500/10 text-amber-500'
                              : 'bg-rose-500/10 text-rose-500'
                          }`}
                        >
                          {post.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-end space-x-1">
                        <button
                          type="button"
                          onClick={() => dispatch(moderatePostAsync({ id: post.id, action: 'approve' }))}
                          title="Approve"
                          className="p-1.5 rounded-[8px] hover:bg-emerald-500/10 text-emerald-500"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => dispatch(moderatePostAsync({ id: post.id, action: 'flag' }))}
                          title="Flag"
                          className="p-1.5 rounded-[8px] hover:bg-amber-500/10 text-amber-500"
                        >
                          <Flag className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => dispatch(removePostAsync(post.id))}
                          title="Remove abusive post"
                          className="p-1.5 rounded-[8px] hover:bg-rose-500/10 text-rose-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="infliq-card p-5">
          <h3 className="text-[15px] font-bold mb-4">Reported Content &amp; Users</h3>
          {reports.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)] py-6 text-center">No open abuse reports.</p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {reports.map((rep) => {
                const repId = rep.id || rep._id;
                const targetType = String(rep.target_type || rep.targetType || 'item').toLowerCase();
                const targetId = rep.target_id || rep.targetId || '';
                const post = posts.find((p) => p.id === targetId);
                const reporterId = rep.reporter_id || rep.reporterId;
                const reporter = rep.reporter?.username ? `@${rep.reporter.username}` : userLabel(reporterId);
                const reportedAt = formatDateTime(rep.created_at || rep.createdAt);
                return (
                  <div key={repId} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-[13.5px]">
                        {rep.reason || rep.title || `Report #${repId}`}
                      </div>
                      {post ? (
                        <div className="mt-1 flex items-center gap-2 text-[12.5px] text-[var(--text-secondary)]">
                          {post.thumbnailUrl && (
                            <img src={post.thumbnailUrl} alt="" className="w-10 h-10 rounded-[8px] object-cover" />
                          )}
                          <span>
                            {post.module}: {post.title} by {post.author}
                          </span>
                          <button
                            type="button"
                            onClick={() => openPost(post.id)}
                            className="text-[#5f03ff] dark:text-[#a78bfa] font-semibold hover:underline"
                          >
                            View post
                          </button>
                        </div>
                      ) : (
                        <div className="mt-1 text-[12.5px] text-[var(--text-secondary)]">
                          {titleCase(targetType)}: {targetType === 'user' ? userLabel(targetId) : targetId || '—'}
                        </div>
                      )}
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">
                        Reported by {reporter}
                        {reportedAt ? ` on ${reportedAt}` : ''} • {titleCase(rep.status || 'open')}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(resolveReportAsync({ id: repId, status: 'resolved' }))
                        }
                        className="px-3 py-1.5 rounded-[8px] bg-emerald-500/10 text-emerald-500 text-xs font-semibold hover:bg-emerald-500/20"
                      >
                        Resolve
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(resolveReportAsync({ id: repId, status: 'dismissed' }))
                        }
                        className="px-3 py-1.5 rounded-[8px] bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-xs font-semibold"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
