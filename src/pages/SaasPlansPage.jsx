import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Check, Sparkles, Loader2, X } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { formatMoney } from '../helpers/normalize';
import { fetchSaasPlans, updateSaasPlanAsync } from '../store/slices/saasSlice';

export default function SaasPlansPage() {
  const dispatch = useDispatch();
  const { plans, plansSummary, loading, error } = useSelector((state) => state.saas);
  const [editingPlan, setEditingPlan] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', highlight: false });

  useEffect(() => {
    dispatch(fetchSaasPlans());
  }, [dispatch]);

  const openEdit = (plan) => {
    setEditingPlan(plan);
    setForm({
      name: plan.name || '',
      price: String(plan.priceMonthly ?? ''),
      highlight: Boolean(plan.highlight),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editingPlan) return;
    const res = await dispatch(
      updateSaasPlanAsync({
        id: editingPlan.id,
        data: { name: form.name.trim(), priceMonthly: Number(form.price), isPopular: form.highlight },
      })
    );
    if (updateSaasPlanAsync.fulfilled.match(res)) {
      setEditingPlan(null);
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title="Billing & Payouts" breadcrumbItem="Subscription Plans" />

      {error && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="infliq-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[16px] font-bold text-[var(--text-primary)]">INFLIQ Creator &amp; Studio Tiers</h2>
          <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">
            Total Active Subscribers:{' '}
            <strong className="text-[var(--text-primary)]">
              {plansSummary?.totalActiveSubscribers ?? '—'}
            </strong>{' '}
            • Combined MRR:{' '}
            <strong className="text-[#5f03ff] dark:text-[#a78bfa]">
              {formatMoney(plansSummary?.combinedMrr)}
            </strong>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[12px] font-semibold self-start">
          <Sparkles className="w-3.5 h-3.5" /> {plansSummary?.renewalRate ?? '—'}% Renewal Rate
        </span>
      </div>

      {loading && plans.length === 0 ? (
        <div className="infliq-card p-10 flex items-center justify-center text-xs text-[var(--text-muted)] gap-2">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading subscription plans...
        </div>
      ) : plans.length === 0 ? (
        <div className="infliq-card p-10 text-center text-xs text-[var(--text-muted)]">
          No subscription plans configured.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`infliq-card p-6 flex flex-col justify-between ${
                plan.highlight ? 'ring-2 ring-[#5f03ff]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-[15px] font-bold text-[var(--text-primary)]">{plan.name}</h3>
                  {plan.highlight && (
                    <span className="px-2 py-0.5 rounded-[8px] bg-[#5f03ff] text-white text-[10.5px] font-semibold">
                      Popular
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-[28px] font-bold text-[var(--text-primary)]">{formatMoney(plan.priceMonthly)}</span>
                  <span className="text-[12.5px] text-[var(--text-muted)]">{plan.period}</span>
                </div>

                <div className="mt-3 py-2.5 px-3 rounded-[10px] bg-[var(--surface-subtle)] text-[12px] flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Subscribers: {plan.subscribers}</span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-[13px] text-[var(--text-secondary)]">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openEdit(plan)}
                className={`mt-6 w-full py-2 rounded-[10px] text-[13px] font-semibold transition-colors ${
                  plan.highlight
                    ? 'infliq-btn-primary'
                    : 'bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa] hover:opacity-90'
                }`}
              >
                Configure Tier
              </button>
            </div>
          ))}
        </div>
      )}

      {editingPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <div className="infliq-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold">Configure {editingPlan.name}</h3>
              <button type="button" onClick={() => setEditingPlan(null)} className="p-1 text-[var(--text-muted)]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Tier Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-[13px]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Monthly price ($)</label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-[13px]"
                />
              </div>
              <label className="flex items-center gap-2 text-[13px]">
                <input
                  type="checkbox"
                  checked={form.highlight}
                  onChange={(e) => setForm({ ...form, highlight: e.target.checked })}
                />
                Highlight as Popular tier
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingPlan(null)}
                  className="px-4 py-2 rounded-[10px] bg-[var(--surface-subtle)] text-[13px] font-medium"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 infliq-btn-primary text-[13px] font-semibold">
                  Save Tier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
