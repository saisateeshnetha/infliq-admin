import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { Radio, Users, Activity, PowerOff, Loader2 } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { fetchLiveStreams, endLiveStreamAsync } from '../store/slices/contentSlice';

export default function LiveStreamsPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const { liveStreams: streams, loading, error } = useSelector((state) => state.content);

  useEffect(() => {
    dispatch(fetchLiveStreams());
  }, [dispatch]);

  const q = searchQuery.toLowerCase();
  const filtered = streams.filter(
    (s) =>
      !q ||
      String(s.title).toLowerCase().includes(q) ||
      String(s.host).toLowerCase().includes(q) ||
      String(s.region).toLowerCase().includes(q)
  );

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="LiveKit Streams Monitor" />

      {error && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
          {error}
        </div>
      )}

      {loading && streams.length === 0 ? (
        <div className="infliq-card p-10 flex items-center justify-center text-xs text-[var(--text-muted)] gap-2">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading live streams...
        </div>
      ) : filtered.length === 0 ? (
        <div className="infliq-card p-10 text-center text-xs text-[var(--text-muted)]">
          No live streams found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((stream) => (
            <div key={stream.id} className="infliq-card p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] font-semibold text-[var(--text-muted)]">{stream.id}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      stream.status === 'Live'
                        ? 'bg-emerald-500/10 text-emerald-500'
                        : 'bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    {stream.status === 'Live' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    )}
                    {stream.status}
                  </span>
                </div>

                <h3 className="text-[15px] font-bold text-[var(--text-primary)]">{stream.title}</h3>
                <p className="text-[12.5px] text-[var(--text-muted)] mt-1">Host: {stream.host}</p>

                <div className="grid grid-cols-3 gap-2 mt-4 p-3 rounded-[12px] bg-[var(--surface-subtle)] text-[12px]">
                  <div>
                    <div className="text-[var(--text-muted)] flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> Viewers
                    </div>
                    <div className="font-semibold text-[var(--text-primary)] mt-0.5">{stream.viewers}</div>
                  </div>
                  <div>
                    <div className="text-[var(--text-muted)] flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5" /> Bitrate
                    </div>
                    <div className="font-semibold text-[var(--text-primary)] mt-0.5">{stream.bitrate}</div>
                  </div>
                  <div>
                    <div className="text-[var(--text-muted)] flex items-center gap-1">
                      <Radio className="w-3.5 h-3.5" /> Edge
                    </div>
                    <div className="font-semibold text-[var(--text-primary)] mt-0.5">{stream.region}</div>
                  </div>
                </div>
              </div>

              {stream.status === 'Live' && (
                <button
                  type="button"
                  onClick={() => dispatch(endLiveStreamAsync(stream.id))}
                  className="w-full py-2 rounded-[10px] bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 text-[12.5px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <PowerOff className="w-4 h-4" /> Terminate Stream
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
