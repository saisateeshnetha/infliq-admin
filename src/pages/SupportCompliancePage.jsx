import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { LifeBuoy, UserX, Download } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { formatDateTime, titleCase } from '../helpers/normalize';
import {
  clearCmsError,
  fetchSupportTickets,
  updateSupportTicketAsync,
  fetchAccountDeletions,
  updateAccountDeletionAsync,
  fetchAccountExports,
  updateAccountExportAsync,
} from '../store/slices/cmsSlice';

const STATUS_FILTERS = {
  tickets: ['all', 'open', 'in_progress', 'resolved', 'closed'],
  deletions: ['all', 'scheduled', 'cancelled', 'completed'],
  exports: ['all', 'queued', 'processing', 'ready', 'failed'],
};

const FETCHERS = {
  tickets: fetchSupportTickets,
  deletions: fetchAccountDeletions,
  exports: fetchAccountExports,
};

const MODAL_TEXT = {
  reply: { title: 'Reply to ticket', submit: 'Send reply' },
  execute: { title: 'Delete this account?', submit: 'Delete account' },
  ready: { title: 'Mark export ready', submit: 'Mark ready' },
};

const BTN = 'px-3 py-1.5 rounded-[8px] text-xs font-semibold';
const BTN_NEUTRAL = `${BTN} bg-[var(--surface-subtle)] text-[var(--text-secondary)]`;
const BTN_GREEN = `${BTN} bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20`;
const BTN_RED = `${BTN} bg-rose-500/10 text-rose-500 hover:bg-rose-500/20`;
const FIELD =
  'w-full p-3 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm';

const labelOf = (status) => String(status || '').replace(/_/g, ' ');
const idOf = (item) => item.id || item._id;
const userOf = (item) =>
  item.userEmail || item.email || item.user?.email || item.username || item.user?.username || '';

export default function SupportCompliancePage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const { tickets, deletions, exportsList, error } = useSelector((state) => state.cms);
  const [activeTab, setActiveTab] = useState('tickets');
  const [filters, setFilters] = useState({ tickets: 'all', deletions: 'all', exports: 'all' });
  const [modal, setModal] = useState(null); // { type: 'reply' | 'execute' | 'ready', item }
  const [text, setText] = useState('');
  const [replyStatus, setReplyStatus] = useState('in_progress');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    dispatch(fetchSupportTickets('all'));
    dispatch(fetchAccountDeletions('all'));
    dispatch(fetchAccountExports('all'));
  }, [dispatch]);

  const changeFilter = (status) => {
    setFilters({ ...filters, [activeTab]: status });
    dispatch(FETCHERS[activeTab](status));
  };

  const run = async (action) => {
    setBusy(true);
    dispatch(clearCmsError());
    const res = await dispatch(action);
    setBusy(false);
    if (res.error) return false;
    // Reload so the list shows the status the server saved
    dispatch(FETCHERS[activeTab](filters[activeTab]));
    return true;
  };

  const openModal = (type, item) => {
    dispatch(clearCmsError());
    setText(type === 'reply' ? item.adminReply || '' : '');
    setReplyStatus(item.status && item.status !== 'open' ? item.status : 'in_progress');
    setModal({ type, item });
  };

  const submitModal = async (e) => {
    e.preventDefault();
    const id = idOf(modal.item);
    const value = text.trim();
    const actions = {
      reply: () => updateSupportTicketAsync({ id, data: { status: replyStatus, adminReply: value } }),
      execute: () => updateAccountDeletionAsync({ id, data: { action: 'execute' } }),
      ready: () => updateAccountExportAsync({ id, data: { status: 'ready', downloadUrl: value } }),
    };
    // Only close this dialog, not another one opened while the request was running
    if (await run(actions[modal.type]())) setModal((open) => (open === modal ? null : open));
  };

  const q = searchQuery.toLowerCase();
  const matches = (item) =>
    !q ||
    [item.subject, item.title, item.description, userOf(item), item.username].some((v) =>
      String(v || '').toLowerCase().includes(q)
    );

  const tabs = [
    { key: 'tickets', label: 'Support Tickets', icon: LifeBuoy, items: tickets },
    { key: 'deletions', label: 'Account Deletions', icon: UserX, items: deletions },
    { key: 'exports', label: 'Data Exports', icon: Download, items: exportsList },
  ];
  const current = tabs.find((t) => t.key === activeTab);
  const rows = current.items.filter(matches);

  const renderActions = (item) => {
    const id = idOf(item);
    if (activeTab === 'tickets') {
      const setStatus = (status) => run(updateSupportTicketAsync({ id, data: { status } }));
      return (
        <>
          <button type="button" className={BTN_NEUTRAL} onClick={() => openModal('reply', item)}>
            {item.adminReply ? 'Edit reply' : 'Reply'}
          </button>
          {item.status !== 'resolved' && item.status !== 'closed' && (
            <button type="button" disabled={busy} className={BTN_GREEN} onClick={() => setStatus('resolved')}>
              Resolve
            </button>
          )}
          {item.status !== 'closed' && (
            <button type="button" disabled={busy} className={BTN_NEUTRAL} onClick={() => setStatus('closed')}>
              Close
            </button>
          )}
        </>
      );
    }
    if (activeTab === 'deletions') {
      if (item.status !== 'scheduled') return null;
      return (
        <>
          <button
            type="button"
            disabled={busy}
            className={BTN_NEUTRAL}
            onClick={() => run(updateAccountDeletionAsync({ id, data: { action: 'cancel' } }))}
          >
            Restore account
          </button>
          <button type="button" className={BTN_RED} onClick={() => openModal('execute', item)}>
            Delete now
          </button>
        </>
      );
    }
    if (item.status === 'ready') return null;
    const setStatus = (status) => run(updateAccountExportAsync({ id, data: { status } }));
    return (
      <>
        {item.status !== 'processing' && (
          <button type="button" disabled={busy} className={BTN_NEUTRAL} onClick={() => setStatus('processing')}>
            Start processing
          </button>
        )}
        <button type="button" className={BTN_GREEN} onClick={() => openModal('ready', item)}>
          Mark ready
        </button>
        {item.status !== 'failed' && (
          <button type="button" disabled={busy} className={BTN_RED} onClick={() => setStatus('failed')}>
            Mark failed
          </button>
        )}
      </>
    );
  };

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Support & Account Requests" />

      {error && !modal && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">{error}</div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {tabs.map(({ key, label, icon: Icon, items }) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-[13px] font-semibold transition-colors ${
              activeTab === key
                ? 'bg-[#5f03ff] text-white'
                : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            <Icon className="w-4 h-4" /> {label} ({items.length})
          </button>
        ))}
      </div>

      <div className="infliq-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-[15px] font-bold">{current.label}</h3>
          <select
            aria-label="Filter by status"
            value={filters[activeTab]}
            onChange={(e) => changeFilter(e.target.value)}
            className="h-9 px-3 rounded-[10px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-xs font-medium capitalize"
          >
            {STATUS_FILTERS[activeTab].map((s) => (
              <option key={s} value={s}>
                {labelOf(s)}
              </option>
            ))}
          </select>
        </div>

        {rows.length === 0 ? (
          <p className="py-8 text-center text-xs text-[var(--text-muted)]">Nothing to show here.</p>
        ) : (
          <div className="divide-y divide-[var(--border-default)]">
            {rows.map((item) => (
              <div
                key={idOf(item)}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-[13.5px]">
                    {item.subject || item.title || userOf(item) || `Request #${idOf(item)}`}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {activeTab === 'tickets' && userOf(item) ? `${userOf(item)} • ` : ''}
                    {activeTab === 'tickets' && item.category ? `${titleCase(item.category)} • ` : ''}
                    Status: <span className="capitalize">{labelOf(item.status) || 'unknown'}</span>
                    {item.scheduledFor ? ` • Deletes on ${formatDateTime(item.scheduledFor)}` : ''}
                    {item.createdAt ? ` • Requested ${formatDateTime(item.createdAt)}` : ''}
                    {activeTab === 'deletions' && item.reason ? ` • Reason: ${item.reason}` : ''}
                  </div>
                  {activeTab === 'tickets' && item.description && (
                    <p className="text-xs text-[var(--text-secondary)] mt-1 whitespace-pre-wrap break-words">
                      {item.description}
                    </p>
                  )}
                  {activeTab === 'tickets' && /^https?:\/\//i.test(item.attachmentUrl || '') && (
                    <a
                      href={item.attachmentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block mt-1 text-xs font-semibold text-[#5f03ff] dark:text-[#a78bfa] hover:underline"
                    >
                      View attachment
                    </a>
                  )}
                  {item.adminReply && (
                    <p className="text-xs text-[var(--text-secondary)] mt-1 whitespace-pre-wrap break-words">
                      <strong>Reply:</strong> {item.adminReply}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">{renderActions(item)}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <form
            onSubmit={submitModal}
            role="dialog"
            aria-modal="true"
            aria-label={MODAL_TEXT[modal.type].title}
            className="infliq-card w-full max-w-md p-6 space-y-4"
          >
            <h3 className="text-[16px] font-bold">{MODAL_TEXT[modal.type].title}</h3>
            {error && <p className="text-xs font-medium text-rose-500">{error}</p>}

            {modal.type === 'execute' && (
              <p className="text-sm text-[var(--text-secondary)]">
                This anonymizes <strong>{userOf(modal.item) || `request #${idOf(modal.item)}`}</strong> and
                signs them out everywhere. It cannot be undone.
              </p>
            )}
            {modal.type === 'reply' && (
              <>
                <textarea
                  rows={5}
                  required
                  aria-label="Reply"
                  placeholder="The user will see this reply in the app"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className={FIELD}
                />
                <select
                  aria-label="Ticket status"
                  value={replyStatus}
                  onChange={(e) => setReplyStatus(e.target.value)}
                  className={`${FIELD} capitalize`}
                >
                  {STATUS_FILTERS.tickets.slice(1).map((s) => (
                    <option key={s} value={s}>
                      {labelOf(s)}
                    </option>
                  ))}
                </select>
              </>
            )}
            {modal.type === 'ready' && (
              <input
                type="url"
                required
                aria-label="Download URL"
                placeholder="Download URL (https://...)"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className={FIELD}
              />
            )}

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModal(null)} className={BTN_NEUTRAL}>
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className={
                  modal.type === 'execute' ? BTN_RED : 'px-4 py-2 infliq-btn-primary text-xs font-semibold'
                }
              >
                {MODAL_TEXT[modal.type].submit}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
