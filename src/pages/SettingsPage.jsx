import { useDispatch, useSelector } from 'react-redux';
import Breadcrumb from '../components/Common/Breadcrumb';
import { toggleFeatureFlag } from '../store/slices/saasSlice';
import {
  changeLayoutMode,
  changeDirection,
  changeLayout,
  setLanguage,
} from '../store/slices/layoutSlice';
import { LANGUAGES } from '../assets/js/themeConfig';

export default function SettingsPage() {
  const dispatch = useDispatch();
  const featureFlags = useSelector((state) => state.saas.featureFlags);
  const { layoutModeType, direction, layoutType, lang } = useSelector((state) => state.layout);

  return (
    <div className="space-y-6">
      <Breadcrumb title="System" breadcrumbItem="Platform Settings & Layout" />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 infliq-card p-6">
          <h3 className="text-[15px] font-bold mb-1">Platform Feature Flags</h3>
          <p className="text-xs text-[var(--text-muted)] mb-5">
            Control real-time capabilities across INFLIQ web &amp; mobile clients.
          </p>

          <div className="divide-y divide-[var(--border-default)]">
            {featureFlags.map((flag) => (
              <div
                key={flag.id}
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
                  onClick={() => dispatch(toggleFeatureFlag(flag.id))}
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
    </div>
  );
}
