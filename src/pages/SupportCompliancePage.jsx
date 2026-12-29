import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { LifeBuoy, UserX, Download } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import {
  fetchSupportTickets,
  updateSupportTicketAsync,
  fetchAccountDeletions,
  updateAccountDeletionAsync,
  fetchAccountExports,
  updateAccountExportAsync,
} from '../store/slices/cmsSlice';

export default function SupportCompliancePage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const { tickets, deletions, exportsList, error } = useSelector((state) => state.cms);
  const [activeTab, setActiveTab] = useState('tickets');

  useEffect(() => {
    dispatch(fetchSupportTickets());
    dispatch(fetchAccountDeletions());
    dispatch(fetchAccountExports());
  }, [dispatch]);

  const q = searchQuery.toLowerCase();

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Support & Account Requests" />

      {error && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {[
          { key: 'tickets', label: `Support Tickets (${tickets.length})`, icon: LifeBuoy },
          { key: 'deletions', label: `Account Deletions (${deletions.length})`, icon: UserX },
          { key: 'exports', label: `Data Exports (${exportsList.length})`, icon: Download },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[13px] font-semibold transition-colors ${
                activeTab === tab.key
                  ? 'bg-[#5f03ff] text-white'
                  : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'tickets' && (
        <div className="infliq-card p-5">
          <h3 className="text-[15px] font-bold mb-4">Support Tickets</h3>
          {tickets.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">No support tickets found.</p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {tickets
                .filter((t) => !q || String(t.subject || t.title || '').toLowerCase().includes(q))
                .map((t) => {
                  const id = t.id || t._id;
                  return (
                    <div key={id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="font-semibold text-[13.5px]">{t.subject || t.title || `Ticket #${id}`}</div>
                        <div className="text-xs text-[var(--text-muted)]">
                          {t.userEmail || t.email || ''} • Status: {t.status || 'open'}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => dispatch(updateSupportTicketAsync({ id, data: { status: 'resolved' } }))}
                          className="px-3 py-1.5 rounded-[8px] bg-emerald-500/10 text-emerald-500 text-xs font-semibold hover:bg-emerald-500/20"
                        >
                          Resolve
                        </button>
                        <button
                          type="button"
                          onClick={() => dispatch(updateSupportTicketAsync({ id, data: { status: 'closed' } }))}
                          className="px-3 py-1.5 rounded-[8px] bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-xs font-semibold"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'deletions' && (
        <div className="infliq-card p-5">
          <h3 className="text-[15px] font-bold mb-4">Scheduled Account Deletion Requests</h3>
          {deletions.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">No deletion requests.</p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {deletions.map((d) => {
                const id = d.id || d._id;
                return (
                  <div key={id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-[13.5px]">{d.userEmail || d.username || `Request #${id}`}</div>
                      <div className="text-xs text-[var(--text-muted)]">Status: {d.status || 'pending'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => dispatch(updateAccountDeletionAsync({ id, data: { status: 'approved' } }))}
                        className="px-3 py-1.5 rounded-[8px] bg-rose-500/10 text-rose-500 text-xs font-semibold"
                      >
                        Approve Deletion
                      </button>
                      <button
                        type="button"
                        onClick={() => dispatch(updateAccountDeletionAsync({ id, data: { status: 'cancelled' } }))}
                        className="px-3 py-1.5 rounded-[8px] bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'exports' && (
        <div className="infliq-card p-5">
          <h3 className="text-[15px] font-bold mb-4">GDPR Data Export Requests</h3>
          {exportsList.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">No data export requests.</p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {exportsList.map((ex) => {
                const id = ex.id || ex._id;
                return (
                  <div key={id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-[13.5px]">{ex.userEmail || ex.username || `Export #${id}`}</div>
                      <div className="text-xs text-[var(--text-muted)]">Status: {ex.status || 'pending'}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(updateAccountExportAsync({ id, data: { status: 'completed' } }))}
                      className="px-3 py-1.5 rounded-[8px] bg-emerald-500/10 text-emerald-500 text-xs font-semibold"
                    >
                      Mark Completed
                    </button>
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
