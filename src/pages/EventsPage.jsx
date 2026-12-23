import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { MapPin, Calendar, Hash, Pin } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { toggleEventStatus, toggleHashtagPinned } from '../store/slices/contentSlice';

export default function EventsPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const events = useSelector((state) => state.content.events);
  const hashtags = useSelector((state) => state.content.hashtags);

  const q = searchQuery.toLowerCase();
  const filteredEvents = events.filter(
    (evt) =>
      !q || evt.title.toLowerCase().includes(q) || evt.city.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Explore Pulse Map & Events" />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Geo-Pinned Events */}
        <div className="xl:col-span-8 infliq-card p-5">
          <h3 className="text-[15px] font-bold text-[var(--text-primary)] mb-4">Global Pulse Events</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse min-w-[580px]">
              <thead>
                <tr className="bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-[12.5px] font-semibold border-y border-[var(--border-default)]">
                  <th className="py-3 px-4">Event</th>
                  <th className="py-3 px-4">City</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Ticket</th>
                  <th className="py-3 px-4">Attendees</th>
                  <th className="py-3 px-4 text-end">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)] text-[13px]">
                {filteredEvents.map((evt) => (
                  <tr key={evt.id} className="hover:bg-[var(--surface-subtle)]/50 transition-colors">
                    <td className="py-3 px-4 font-semibold text-[var(--text-primary)]">{evt.title}</td>
                    <td className="py-3 px-4 text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#5f03ff] dark:text-[#a78bfa]" /> {evt.city}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-[var(--text-secondary)]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {evt.date}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-[var(--text-primary)]">{evt.price}</td>
                    <td className="py-3 px-4 text-[var(--text-secondary)]">{evt.attendees}</td>
                    <td className="py-3 px-4 text-end">
                      <button
                        type="button"
                        onClick={() => dispatch(toggleEventStatus(evt.id))}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-colors ${
                          evt.status === 'Published'
                            ? 'bg-emerald-500/10 text-emerald-500'
                            : 'bg-amber-500/10 text-amber-500'
                        }`}
                      >
                        {evt.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Trending Hashtags */}
        <div className="xl:col-span-4 infliq-card p-5">
          <h3 className="text-[15px] font-bold text-[var(--text-primary)] mb-4">Trending Hashtags</h3>
          <div className="space-y-3">
            {hashtags.map((item) => (
              <div
                key={item.rank}
                className="p-3 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-[8px] bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa] text-xs font-bold flex items-center justify-center shrink-0">
                    #{item.rank}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[var(--text-primary)] truncate flex items-center gap-1">
                      <Hash className="w-3.5 h-3.5 text-[#5f03ff] dark:text-[#a78bfa]" />
                      {item.tag.replace('#', '')}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">
                      {item.views} views • <span className="text-emerald-500 font-medium">{item.growth}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch(toggleHashtagPinned(item.rank))}
                  className={`p-1.5 rounded-[8px] transition-colors ${
                    item.pinned
                      ? 'bg-[#5f03ff] text-white'
                      : 'bg-[var(--surface-raised)] text-[var(--text-secondary)] border border-[var(--border-default)]'
                  }`}
                  title={item.pinned ? 'Pinned to Explore' : 'Pin to Explore'}
                >
                  <Pin className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
