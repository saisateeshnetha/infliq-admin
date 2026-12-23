import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import Breadcrumb from '../components/Common/Breadcrumb';
import { updateInvoiceStatus } from '../store/slices/saasSlice';

export default function InvoicesPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const invoices = useSelector((state) => state.saas.invoices);

  const q = searchQuery.toLowerCase();
  const filtered = invoices.filter(
    (inv) =>
      !q ||
      inv.customer.toLowerCase().includes(q) ||
      inv.id.toLowerCase().includes(q) ||
      inv.plan.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-5">
      <Breadcrumb title="Billing & Payouts" breadcrumbItem="Invoices & Creator Payouts" />

      <div className="infliq-card p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-[12.5px] font-semibold border-y border-[var(--border-default)]">
                <th className="py-3 px-4">Invoice ID</th>
                <th className="py-3 px-4">Tenant / Creator</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-end">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-default)] text-[13px]">
              {filtered.map((inv) => (
                <tr key={inv.id} className="hover:bg-[var(--surface-subtle)]/50 transition-colors">
                  <td className="py-3 px-4 font-semibold text-[var(--text-primary)]">{inv.id}</td>
                  <td className="py-3 px-4 text-[var(--text-primary)]">{inv.customer}</td>
                  <td className="py-3 px-4 text-[var(--text-secondary)]">{inv.plan}</td>
                  <td className="py-3 px-4 text-[var(--text-muted)]">{inv.date}</td>
                  <td className="py-3 px-4 font-semibold text-[var(--text-primary)]">{inv.amount}</td>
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
                  <td className="py-3 px-4 text-end space-x-2">
                    {inv.status !== 'Paid' && (
                      <button
                        type="button"
                        onClick={() => dispatch(updateInvoiceStatus({ id: inv.id, status: 'Paid' }))}
                        className="px-2.5 py-1 rounded-[8px] bg-emerald-500/10 text-emerald-500 text-[11.5px] font-medium hover:bg-emerald-500/20"
                      >
                        Mark Paid
                      </button>
                    )}
                    {inv.status !== 'Refund' && (
                      <button
                        type="button"
                        onClick={() => dispatch(updateInvoiceStatus({ id: inv.id, status: 'Refund' }))}
                        className="px-2.5 py-1 rounded-[8px] bg-rose-500/10 text-rose-500 text-[11.5px] font-medium hover:bg-rose-500/20"
                      >
                        Refund
                      </button>
                    )}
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
