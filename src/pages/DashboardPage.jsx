import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useOutletContext } from 'react-router-dom';
import {
  Users,
  Eye,
  DollarSign,
  ArrowUpRight,
  TrendingUp,
  Radio,
  ShieldAlert,
  CheckCircle2,
  MapPin,
  Loader2,
} from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { fetchDashboard } from '../store/slices/saasSlice';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const { adminUser } = useSelector((state) => state.auth);
  const { activeTenant } = useSelector((state) => state.layout);
  const { dashboard, loading, error } = useSelector((state) => state.saas);

  const [period, setPeriod] = useState('Year');

  useEffect(() => {
    dispatch(fetchDashboard(period.toLowerCase()));
  }, [dispatch, period]);

  const kpis = dashboard?.kpis || dashboard?.summary || {};
  const bars = Array.isArray(dashboard?.engagementSeries)
    ? dashboard.engagementSeries
    : Array.isArray(dashboard?.series)
    ? dashboard.series
    : Array.isArray(dashboard?.chart)
    ? dashboard.chart
    : [];
  const activities = Array.isArray(dashboard?.activity)
    ? dashboard.activity
    : Array.isArray(dashboard?.recentActivity)
    ? dashboard.recentActivity
    : [];
  const topCities = Array.isArray(dashboard?.topCities) ? dashboard.topCities : [];
  const trafficSources = Array.isArray(dashboard?.trafficSources) ? dashboard.trafficSources : [];
  const latestTransactions = Array.isArray(dashboard?.latestTransactions)
    ? dashboard.latestTransactions
    : Array.isArray(dashboard?.transactions)
    ? dashboard.transactions
    : [];

  const q = searchQuery.toLowerCase();
  const filteredInvoices = latestTransactions.filter((inv) => {
    if (!q) return true;
    const customer = String(inv.customer || inv.tenant || '').toLowerCase();
    const id = String(inv.id || '').toLowerCase();
    return customer.includes(q) || id.includes(q);
  });

  const maxBarTotal = Math.max(
    1,
    ...bars.map((b) => (Number(b.feed) || 0) + (Number(b.video) || 0) + (Number(b.saas) || 0))
  );

  const goalPct = Number(kpis.revenueGoalPercent ?? kpis.goalPercent ?? 0);
  const clampedGoal = Math.max(0, Math.min(100, goalPct));
  const firstName = (adminUser?.name || 'Admin').split(' ')[0];

  return (
    <div className="space-y-6">
      <Breadcrumb title={activeTenant || 'Admin'} breadcrumbItem="Dashboard" />

      {error && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
          {error}
        </div>
      )}

      {/* Top Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left: Hero Card + Monthly Revenue */}
        <div className="xl:col-span-4 space-y-6">
          <div className="infliq-card overflow-hidden">
            <div
              className="p-6 text-white relative"
              style={{
                backgroundImage:
                  'linear-gradient(146deg, rgb(0, 20, 135) 6.3%, rgb(112, 64, 189) 112.6%)',
              }}
            >
              <h2 className="text-lg font-bold">Welcome back, {firstName}</h2>
              <p className="text-xs text-white/80 mt-0.5">
                {activeTenant} {adminUser?.role ? `• ${adminUser.role}` : ''}
              </p>
              <div className="mt-5 flex items-center justify-between text-xs">
                <div>
                  <span className="text-white/75 block">Creators</span>
                  <strong className="text-base">{kpis.creatorsCount ?? kpis.activeCreators ?? '—'}</strong>
                </div>
                <div>
                  <span className="text-white/75 block">Monthly Revenue</span>
                  <strong className="text-base">{kpis.monthlyRevenue ?? kpis.mrr ?? '—'}</strong>
                </div>
                <div>
                  <span className="text-white/75 block">Live Rooms</span>
                  <strong className="text-base text-emerald-300">
                    {kpis.liveRooms ?? kpis.activeLiveStreams ?? 0} Live
                  </strong>
                </div>
              </div>
            </div>
            <div className="p-5 flex items-center justify-between">
              <span className="text-xs text-[var(--text-secondary)]">
                {adminUser?.lastLogin ? `Last login: ${adminUser.lastLogin}` : 'Session active'}
              </span>
              <Link
                to="/settings"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 infliq-btn-primary text-xs font-semibold"
              >
                Settings <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="infliq-card p-6">
            <h3 className="text-[15px] font-bold mb-3">Monthly Revenue</h3>
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-2xl font-bold">{kpis.monthlyRevenue ?? kpis.mrr ?? '—'}</div>
                <div className="flex items-center gap-1.5 mt-1.5 text-xs">
                  <span className="inline-flex items-center gap-0.5 text-emerald-500 font-semibold">
                    {kpis.revenueGrowth ?? '0%'} <TrendingUp className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[var(--text-muted)]">vs last month</span>
                </div>
                <Link
                  to="/billing/plans"
                  className="inline-flex items-center gap-1 mt-4 px-3.5 py-1.5 infliq-btn-primary text-xs font-semibold"
                >
                  View Plans <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--surface-subtle)" strokeWidth="10" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#5f03ff"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="251.2"
                    strokeDashoffset={251.2 * (1 - clampedGoal / 100)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-sm font-bold">{clampedGoal}%</span>
                  <span className="text-[10px] text-[var(--text-muted)]">Goal</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: KPIs + Stacked Bar Chart */}
        <div className="xl:col-span-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="infliq-card p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">Active Creators</p>
                <h4 className="text-xl font-bold mt-1">{kpis.activeCreators ?? '—'}</h4>
                <span className="text-[11.5px] text-emerald-500 font-semibold">
                  {kpis.creatorsGrowth ?? ''}
                </span>
              </div>
              <div className="w-11 h-11 infliq-icon-badge">
                <Users className="w-5 h-5" />
              </div>
            </div>

            <div className="infliq-card p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">Shorts &amp; Vision Views</p>
                <h4 className="text-xl font-bold mt-1">{kpis.videoViews ?? kpis.totalViews ?? '—'}</h4>
                <span className="text-[11.5px] text-emerald-500 font-semibold">
                  {kpis.viewsGrowth ?? ''}
                </span>
              </div>
              <div className="w-11 h-11 infliq-icon-badge">
                <Eye className="w-5 h-5" />
              </div>
            </div>

            <div className="infliq-card p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">Avg. Creator Payout</p>
                <h4 className="text-xl font-bold mt-1">{kpis.avgPayout ?? '—'}</h4>
                <span className="text-[11.5px] text-amber-500 font-semibold">
                  {kpis.payoutGrowth ?? ''}
                </span>
              </div>
              <div className="w-11 h-11 infliq-icon-badge">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="infliq-card p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h3 className="text-[15px] font-bold">Platform Engagement &amp; Growth</h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Feed &amp; Buzz, Shorts &amp; Vision, and Subscription Activity
                </p>
              </div>
              <div className="inline-flex rounded-[12px] bg-[var(--surface-subtle)] p-1 self-start">
                {['Week', 'Month', 'Year'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPeriod(tab)}
                    className={`px-3 py-1 rounded-[10px] text-xs font-semibold transition-colors ${
                      period === tab
                        ? 'bg-[#5f03ff] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {loading && bars.length === 0 ? (
              <div className="h-56 flex items-center justify-center text-xs text-[var(--text-muted)] gap-2">
                <Loader2 className="w-4 h-4 animate-spin" /> Loading engagement data...
              </div>
            ) : bars.length === 0 ? (
              <div className="h-56 flex items-center justify-center text-xs text-[var(--text-muted)]">
                No engagement series data available for this period.
              </div>
            ) : (
              <>
                <div className="h-56 flex items-end justify-between gap-2 sm:gap-3 pt-4 border-b border-[var(--border-default)] pb-2">
                  {bars.map((bar) => {
                    const feedH = Math.round(((Number(bar.feed) || 0) / maxBarTotal) * 100);
                    const videoH = Math.round(((Number(bar.video) || 0) / maxBarTotal) * 100);
                    const saasH = Math.round(((Number(bar.saas) || 0) / maxBarTotal) * 100);
                    return (
                      <div key={bar.label} className="flex-1 flex flex-col items-center h-full justify-end">
                        <div className="w-full max-w-[22px] flex flex-col-reverse rounded-t-md overflow-hidden h-full justify-start">
                          <div style={{ height: `${feedH}%` }} className="bg-[#5f03ff]" />
                          <div style={{ height: `${videoH}%` }} className="bg-[#a78bfa]" />
                          <div style={{ height: `${saasH}%` }} className="bg-emerald-500" />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-between gap-2 sm:gap-3 pt-2">
                  {bars.map((bar) => (
                    <span key={bar.label} className="flex-1 text-center text-[11px] text-[var(--text-muted)]">
                      {bar.label}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <div className="infliq-card p-6">
          <h3 className="text-[15px] font-bold mb-4">Platform Activity</h3>
          {activities.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No recent activity.</p>
          ) : (
            <div className="space-y-4 border-s-2 border-[var(--border-default)] ms-2 ps-4">
              {activities.map((act, idx) => (
                <div key={act.id || idx} className="relative">
                  {act.type === 'live' ? (
                    <Radio className="w-4 h-4 text-emerald-500 absolute -start-[25px] top-0.5 bg-[var(--surface-raised)]" />
                  ) : act.type === 'alert' || act.type === 'moderation' ? (
                    <ShieldAlert className="w-4 h-4 text-amber-500 absolute -start-[25px] top-0.5 bg-[var(--surface-raised)]" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-[#5f03ff] absolute -start-[25px] top-0.5 bg-[var(--surface-raised)]" />
                  )}
                  <div className="text-[11px] text-[var(--text-muted)]">{act.time || act.createdAt}</div>
                  <p className="text-[13px] font-medium">{act.message || act.title}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="infliq-card p-6">
          <h3 className="text-[15px] font-bold mb-4">Top Global Pulse Cities</h3>
          {topCities.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No city metrics available.</p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {topCities.map((row) => (
                <div key={row.city} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 infliq-icon-badge">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold">{row.city}</div>
                      <div className="text-[11.5px] text-[var(--text-muted)]">
                        {row.users ?? row.creators ?? 0} creators
                      </div>
                    </div>
                  </div>
                  {row.growth && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500">
                      {row.growth}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="infliq-card p-6 md:col-span-2 xl:col-span-1">
          <h3 className="text-[15px] font-bold mb-4">Module Traffic Source</h3>
          {trafficSources.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No traffic source data available.</p>
          ) : (
            <div className="space-y-4">
              {trafficSources.map((item, idx) => {
                const pct = parseFloat(String(item.percent ?? item.value ?? 0)) || 0;
                const colors = ['bg-[#5f03ff]', 'bg-emerald-500', 'bg-amber-500', 'bg-sky-500'];
                return (
                  <div key={item.name}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-[var(--text-muted)]">{item.value ?? `${pct}%`}</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--surface-subtle)] overflow-hidden">
                      <div
                        style={{ width: `${Math.min(100, pct)}%` }}
                        className={`h-full rounded-full ${colors[idx % colors.length]}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Latest Transactions */}
      <div className="infliq-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[15px] font-bold">Latest Transactions</h3>
          <Link to="/billing/invoices" className="text-xs font-semibold text-[#5f03ff] dark:text-[#a78bfa] hover:underline">
            View all
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[660px]">
            <thead>
              <tr className="bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-xs font-semibold border-y border-[var(--border-default)]">
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Creator / Tenant</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Payment Status</th>
                <th className="py-3 px-4">Payment Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-default)] text-[13px]">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-xs text-[var(--text-muted)]">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-[var(--surface-subtle)]/50 transition-colors">
                    <td className="py-3 px-4 font-semibold">{inv.id}</td>
                    <td className="py-3 px-4">{inv.customer || inv.tenant}</td>
                    <td className="py-3 px-4 text-[var(--text-muted)]">{inv.date}</td>
                    <td className="py-3 px-4 font-semibold">{inv.amount}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          String(inv.status).toLowerCase() === 'paid'
                            ? 'bg-emerald-500/10 text-emerald-500'
                            : String(inv.status).toLowerCase() === 'pending'
                            ? 'bg-amber-500/10 text-amber-500'
                            : 'bg-rose-500/10 text-rose-500'
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-[var(--text-secondary)]">{inv.method || '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
