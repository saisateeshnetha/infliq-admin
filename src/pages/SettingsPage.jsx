import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Activity, RefreshCw } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { apiGetSystemHealth } from '../helpers/fakebackend_helper';
import {
  fetchFeatureFlags,
  toggleFeatureFlagAsync,
  fetchAuditLogs,
} from '../store/slices/saasSlice';
import {
  changeLayoutMode,
  changeDirection,
  changeLayout,
  setLanguage,
} from '../store/slices/layoutSlice';
import { formatDateTime } from '../helpers/normalize';
import { LANGUAGES } from '../assets/js/themeConfig';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const { featureFlags, auditLogs, error } = useSelector((state) => state.saas);
  const { layoutModeType, direction, layoutType, lang } = useSelector((state) => state.layout);
  const [health, setHealth] = useState(null);
  const [healthLoading, setHealthLoading] = useState(false);

  const checkHealth = async () => {
    setHealthLoading(true);
    try {
      const res = await apiGetSystemHealth();
      setHealth(res);
    } catch {
      setHealth({ status: 'unreachable' });
    } finally {
      setHealthLoading(false);
    }
  };

  useEffect(() => {
    dispatch(fetchFeatureFlags());
    dispatch(fetchAuditLogs());
    apiGetSystemHealth()
      .then((res) => setHealth(res))
      .catch(() => setHealth({ status: 'unreachable' }));
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <Breadcrumb title="System" breadcrumbItem="Platform Settings & Layout" />

      {error && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 infliq-card p-6">
          <h3 className="text-[15px] font-bold mb-1">Platform Feature Flags</h3>
          <p className="text-xs text-[var(--text-muted)] mb-5">
            Control real-time capabilities across INFLIQ web &amp; mobile clients.
          </p>

          {featureFlags.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)] py-4">No feature flags returned from server.</p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {featureFlags.map((flag) => (
                <div
                  key={flag.key || flag.id}
                  className="py-3.5 flex items-center justify-between gap-4 first:pt-0 last:pb-0"
                >
                  <div>
                    <div className="text-[13.5px] font-semibold">{flag.name}</div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">{flag.description}</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={flag.enabled}
                    onClick={() =>
                      dispatch(
                        toggleFeatureFlagAsync({
                          key: flag.key || flag.id,
                          enabled: !flag.enabled,
                        })
                      )
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                      flag.enabled ? 'bg-[#5f03ff]' : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                        flag.enabled ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="xl:col-span-5 infliq-card p-6 space-y-5">
          <h3 className="text-[15px] font-bold">Theme, Layout &amp; RTL Mode</h3>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase mb-2">
              Mode Setting
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {['light', 'dark'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => dispatch(changeLayoutMode(m))}
                  className={`py-2.5 rounded-[12px] border text-xs font-semibold capitalize ${
                    layoutModeType === m
                      ? 'border-[#5f03ff] bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa]'
                      : 'border-[var(--border-default)]'
                  }`}
                >
                  {m} Mode
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase mb-2">
              Layout Type
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {['vertical', 'horizontal'].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => dispatch(changeLayout(l))}
                  className={`py-2.5 rounded-[12px] border text-xs font-semibold capitalize ${
                    layoutType === l
                      ? 'border-[#5f03ff] bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa]'
                      : 'border-[var(--border-default)]'
                  }`}
                >
                  {l} Layout
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase mb-2">
              RTL / Direction &amp; Language
            </label>
            <div className="grid grid-cols-2 gap-2.5 mb-3">
              {['ltr', 'rtl'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => dispatch(changeDirection(d))}
                  className={`py-2.5 rounded-[12px] border text-xs font-semibold uppercase ${
                    direction === d
                      ? 'border-[#5f03ff] bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa]'
                      : 'border-[var(--border-default)]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <select
              value={lang}
              onChange={(e) => dispatch(setLanguage(e.target.value))}
              className="w-full h-10 px-3 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-xs font-medium"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="infliq-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 infliq-icon-badge shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[14px] font-bold flex items-center gap-2">
              API Gateway Status
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                  health?.status === 'ok'
                    ? 'bg-emerald-500/10 text-emerald-500'
                    : 'bg-amber-500/10 text-amber-500'
                }`}
              >
                {health?.status || 'checking...'}
              </span>
            </div>
            <div className="text-xs text-[var(--text-muted)]">
              {health?.service ? `${health.service} • ` : ''}
              {health?.ts ? `Last checked: ${health.ts}` : 'https://16.112.220.169.sslip.io/health'}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={checkHealth}
          disabled={healthLoading}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-[var(--surface-subtle)] text-xs font-semibold hover:opacity-80 disabled:opacity-50 self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${healthLoading ? 'animate-spin' : ''}`} />
          Refresh Health
        </button>
      </div>

      <div className="infliq-card p-6">
        <h3 className="text-[15px] font-bold mb-4">Admin Audit Logs</h3>
        {auditLogs.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">No audit logs available.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-xs font-semibold border-y border-[var(--border-default)]">
                  <th className="py-2.5 px-4">Action</th>
                  <th className="py-2.5 px-4">Admin</th>
                  <th className="py-2.5 px-4">Target</th>
                  <th className="py-2.5 px-4">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)] text-[12.5px]">
                {auditLogs.map((log, idx) => (
                  <tr key={log.id || log._id || idx}>
                    <td className="py-2.5 px-4 font-semibold">{log.action || log.event}</td>
                    <td className="py-2.5 px-4 text-[var(--text-secondary)]">
                      {log.admin_name || log.admin_email || log.admin_id || '—'}
                    </td>
                    <td className="py-2.5 px-4 text-[var(--text-secondary)]">
                      {[log.target_type, log.target_id].filter(Boolean).join(' ') || '—'}
                    </td>
                    <td className="py-2.5 px-4 text-[var(--text-muted)]">
                      {formatDateTime(log.created_at || log.createdAt) || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
