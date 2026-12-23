import { useState } from 'react';
import { useSelector } from 'react-redux';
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
} from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';

const CHART_DATA = {
  Year: [
    { label: 'Jan', feed: 44, video: 22, saas: 18 },
    { label: 'Feb', feed: 55, video: 28, saas: 24 },
    { label: 'Mar', feed: 41, video: 35, saas: 29 },
    { label: 'Apr', feed: 67, video: 32, saas: 34 },
    { label: 'May', feed: 49, video: 40, saas: 38 },
    { label: 'Jun', feed: 63, video: 45, saas: 42 },
    { label: 'Jul', feed: 72, video: 48, saas: 46 },
    { label: 'Aug', feed: 68, video: 52, saas: 50 },
    { label: 'Sep', feed: 78, video: 56, saas: 54 },
    { label: 'Oct', feed: 84, video: 61, saas: 58 },
    { label: 'Nov', feed: 88, video: 64, saas: 62 },
    { label: 'Dec', feed: 95, video: 70, saas: 68 },
  ],
  Month: [
    { label: 'W1', feed: 62, video: 42, saas: 48 },
    { label: 'W2', feed: 74, video: 50, saas: 52 },
    { label: 'W3', feed: 81, video: 58, saas: 60 },
    { label: 'W4', feed: 92, video: 66, saas: 68 },
  ],
  Week: [
    { label: 'Mon', feed: 50, video: 32, saas: 38 },
    { label: 'Tue', feed: 64, video: 41, saas: 44 },
    { label: 'Wed', feed: 58, video: 39, saas: 42 },
    { label: 'Thu', feed: 72, video: 49, saas: 53 },
    { label: 'Fri', feed: 85, video: 60, saas: 61 },
    { label: 'Sat', feed: 91, video: 68, saas: 64 },
    { label: 'Sun', feed: 78, video: 54, saas: 55 },
  ],
};

export default function DashboardPage() {
  const { searchQuery = '' } = useOutletContext() || {};
  const { adminUser } = useSelector((state) => state.auth);
  const { activeTenant } = useSelector((state) => state.layout);
  const users = useSelector((state) => state.users.items);
  const liveStreams = useSelector((state) => state.content.liveStreams);
  const invoices = useSelector((state) => state.saas.invoices);

  const [period, setPeriod] = useState('Year');
  const bars = CHART_DATA[period];
  const activeLiveCount = liveStreams.filter((s) => s.status === 'Live').length;

  const filteredInvoices = invoices.filter(
    (inv) =>
      inv.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <Breadcrumb title={activeTenant} breadcrumbItem="Dashboard" />

      {/* Top Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left: INFLIQ Figma Gradient Hero Card + Monthly Revenue */}
        <div className="xl:col-span-4 space-y-6">
          <div className="infliq-card overflow-hidden">
            <div
              className="p-6 text-white relative"
              style={{
                backgroundImage:
                  'linear-gradient(146deg, rgb(0, 20, 135) 6.3%, rgb(112, 64, 189) 112.6%)',
              }}
            >
              <h2 className="text-lg font-bold">Welcome back, {adminUser.name.split(' ')[0]}</h2>
              <p className="text-xs text-white/80 mt-0.5">{activeTenant} • {adminUser.role}</p>
              <div className="mt-5 flex items-center justify-between text-xs">
                <div>
                  <span className="text-white/75 block">Creators</span>
                  <strong className="text-base">{users.length}K</strong>
                </div>
                <div>
                  <span className="text-white/75 block">Monthly Revenue</span>
                  <strong className="text-base">$869K</strong>
                </div>
                <div>
                  <span className="text-white/75 block">Live Rooms</span>
                  <strong className="text-base text-emerald-300">{activeLiveCount} Live</strong>
                </div>
              </div>
            </div>
            <div className="p-5 flex items-center justify-between">
              <span className="text-xs text-[var(--text-secondary)]">Last login: {adminUser.lastLogin}</span>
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
                <div className="text-2xl font-bold">$86,910</div>
                <div className="flex items-center gap-1.5 mt-1.5 text-xs">
                  <span className="inline-flex items-center gap-0.5 text-emerald-500 font-semibold">
                    +12.4% <TrendingUp className="w-3.5 h-3.5" />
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
                    strokeDashoffset={251.2 * (1 - 0.76)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-sm font-bold">76%</span>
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
                <h4 className="text-xl font-bold mt-1">64,520</h4>
                <span className="text-[11.5px] text-emerald-500 font-semibold">+8.2% this week</span>
              </div>
              <div className="w-11 h-11 infliq-icon-badge">
                <Users className="w-5 h-5" />
              </div>
            </div>

            <div className="infliq-card p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">Shorts &amp; Vision Views</p>
                <h4 className="text-xl font-bold mt-1">2.48M</h4>
                <span className="text-[11.5px] text-emerald-500 font-semibold">+14.6% this week</span>
              </div>
              <div className="w-11 h-11 infliq-icon-badge">
                <Eye className="w-5 h-5" />
              </div>
            </div>

            <div className="infliq-card p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">Avg. Creator Payout</p>
                <h4 className="text-xl font-bold mt-1">$1,420</h4>
                <span className="text-[11.5px] text-amber-500 font-semibold">+4.1% vs prev</span>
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

            <div className="h-56 flex items-end justify-between gap-2 sm:gap-3 pt-4 border-b border-[var(--border-default)] pb-2">
              {bars.map((bar) => {
                const maxTotal = 240;
                const feedH = Math.round((bar.feed / maxTotal) * 100);
                const videoH = Math.round((bar.video / maxTotal) * 100);
                const saasH = Math.round((bar.saas / maxTotal) * 100);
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
          </div>
        </div>
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <div className="infliq-card p-6">
          <h3 className="text-[15px] font-bold mb-4">Platform Activity</h3>
          <div className="space-y-4 border-s-2 border-[var(--border-default)] ms-2 ps-4">
            <div className="relative">
              <Radio className="w-4 h-4 text-emerald-500 absolute -start-[25px] top-0.5 bg-[var(--surface-raised)]" />
              <div className="text-[11px] text-[var(--text-muted)]">Just now</div>
              <p className="text-[13px] font-medium">Rizwana Khan started LiveKit room (1,842 viewers)</p>
            </div>
            <div className="relative">
              <ShieldAlert className="w-4 h-4 text-amber-500 absolute -start-[25px] top-0.5 bg-[var(--surface-raised)]" />
              <div className="text-[11px] text-[var(--text-muted)]">18 mins ago</div>
              <p className="text-[13px] font-medium">AI Guard flagged post #PST-403 for review</p>
            </div>
            <div className="relative">
              <CheckCircle2 className="w-4 h-4 text-[#5f03ff] absolute -start-[25px] top-0.5 bg-[var(--surface-raised)]" />
              <div className="text-[11px] text-[var(--text-muted)]">1 hour ago</div>
              <p className="text-[13px] font-medium">Quantum Builders renewed Enterprise Creator plan</p>
            </div>
          </div>
        </div>

        <div className="infliq-card p-6">
          <h3 className="text-[15px] font-bold mb-4">Top Global Pulse Cities</h3>
          <div className="divide-y divide-[var(--border-default)]">
            {[
              { city: 'Tokyo, JP', users: '18,420', growth: '+24%' },
              { city: 'London, UK', users: '14,190', growth: '+19%' },
              { city: 'Mumbai, IN', users: '12,840', growth: '+31%' },
            ].map((row) => (
              <div key={row.city} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 infliq-icon-badge">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold">{row.city}</div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">{row.users} creators</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500">
                  {row.growth}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="infliq-card p-6 md:col-span-2 xl:col-span-1">
          <h3 className="text-[15px] font-bold mb-4">Module Traffic Source</h3>
          <div className="space-y-4">
            {[
              { name: 'Feed & Stories', value: '42%', width: 'w-[42%]', color: 'bg-[#5f03ff]' },
              { name: 'Shorts & Vision', value: '29%', width: 'w-[29%]', color: 'bg-emerald-500' },
              { name: 'Explore Pulse Map', value: '18%', width: 'w-[18%]', color: 'bg-amber-500' },
              { name: 'Communities & Live', value: '11%', width: 'w-[11%]', color: 'bg-sky-500' },
            ].map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-[var(--text-muted)]">{item.value}</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--surface-subtle)] overflow-hidden">
                  <div className={`h-full rounded-full ${item.color} ${item.width}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Latest Transactions */}
      <div className="infliq-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[15px] font-bold">Latest Transactions</h3>
          <Link to="/billing/invoices" className="text-xs font-semibold text-[#5f03ff] dark:text-[#a78bfa] hover:underline">
            View All →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-xs font-semibold">
                <th className="py-3 px-4 rounded-s-[10px]">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4 rounded-e-[10px]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-default)] text-[13px]">
              {filteredInvoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="py-3 px-4 font-semibold">{inv.id}</td>
                  <td className="py-3 px-4">{inv.customer}</td>
                  <td className="py-3 px-4 text-[var(--text-muted)]">{inv.plan}</td>
                  <td className="py-3 px-4 text-[var(--text-muted)]">{inv.date}</td>
                  <td className="py-3 px-4 font-semibold">{inv.amount}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        inv.status === 'Paid'
                          ? 'bg-emerald-500/10 text-emerald-500'
                          : inv.status === 'Pending'
                          ? 'bg-amber-500/10 text-amber-500'
                          : 'bg-rose-500/10 text-rose-500'
                      }`}
                    >
                      {inv.status}
                    </span>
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
