import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { Check, Flag, Trash2, Heart, MessageSquare } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { updatePostStatus } from '../store/slices/contentSlice';

export default function ModerationPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const posts = useSelector((state) => state.content.posts);
  const [filter, setFilter] = useState('All');

  const filtered = posts.filter((p) => {
    const matchesStatus = filter === 'All' || p.status === filter;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q) ||
      p.module.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Feed, Buzz & Stories Moderation" />

      <div className="infliq-card p-5">
        <div className="flex flex-wrap items-center gap-2 mb-5">
          {['All', 'Published', 'Flagged', 'Removed'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-[10px] text-[12.5px] font-medium transition-colors ${
                filter === tab
                  ? 'bg-[#5f03ff] text-white'
                  : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab}
            </button>
          ))}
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
              {filtered.map((post) => (
                <tr key={post.id} className="hover:bg-[var(--surface-subtle)]/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[var(--text-primary)]">{post.title}</div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">
                      {post.id} • Layout: {post.layout} • {post.createdAt}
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
                      onClick={() => dispatch(updatePostStatus({ id: post.id, status: 'Published' }))}
                      title="Approve"
                      className="p-1.5 rounded-[8px] hover:bg-emerald-500/10 text-emerald-500"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch(updatePostStatus({ id: post.id, status: 'Flagged' }))}
                      title="Flag"
                      className="p-1.5 rounded-[8px] hover:bg-amber-500/10 text-amber-500"
                    >
                      <Flag className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch(updatePostStatus({ id: post.id, status: 'Removed' }))}
                      title="Remove"
                      className="p-1.5 rounded-[8px] hover:bg-rose-500/10 text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
