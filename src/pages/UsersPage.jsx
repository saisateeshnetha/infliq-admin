import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { BadgeCheck, UserPlus, Trash2, ShieldBan, CheckCircle, Loader2, X } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import {
  fetchUsers,
  createUserAsync,
  updateUserStatusAsync,
  toggleUserVerificationAsync,
  deleteUserAsync,
  fetchVerificationRequests,
  reviewVerificationRequestAsync,
} from '../store/slices/usersSlice';

export default function UsersPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const { items: users, verificationRequests, loading, error } = useSelector((state) => state.users);

  const [activeTab, setActiveTab] = useState('users');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    handle: '',
    email: '',
    plan: 'Creator Pro',
    region: '',
  });

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchVerificationRequests());
  }, [dispatch]);

  const filtered = users.filter((u) => {
    const matchesStatus =
      statusFilter === 'All' || String(u.status).toLowerCase() === statusFilter.toLowerCase();
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      String(u.name).toLowerCase().includes(q) ||
      String(u.handle).toLowerCase().includes(q) ||
      String(u.email).toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    const res = await dispatch(
      createUserAsync({
        name: form.name.trim(),
        username: form.handle.trim().replace(/^@/, ''),
        email: form.email.trim(),
        plan: form.plan,
        region: form.region.trim(),
      })
    );
    if (createUserAsync.fulfilled.match(res)) {
      setForm({
        name: '',
        handle: '',
        email: '',
        plan: 'Creator Pro',
        region: '',
      });
      setShowAddModal(false);
      dispatch(fetchUsers()); // the create response has no id
    }
  };

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Users & Creators" />

      {error && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-[10px] text-[13px] font-semibold transition-colors ${
            activeTab === 'users'
              ? 'bg-[#5f03ff] text-white'
              : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          All Creators ({users.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('verification')}
          className={`px-4 py-2 rounded-[10px] text-[13px] font-semibold transition-colors ${
            activeTab === 'verification'
              ? 'bg-[#5f03ff] text-white'
              : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          Verification Requests ({verificationRequests.length})
        </button>
      </div>

      {activeTab === 'users' ? (
        <div className="infliq-card p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="flex flex-wrap items-center gap-2">
              {['All', 'Active', 'Pending', 'Suspended', 'Banned', 'Deleted'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-[10px] text-[12.5px] font-medium transition-colors ${
                    statusFilter === tab
                      ? 'bg-[#5f03ff] text-white'
                      : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 infliq-btn-primary text-[13px] font-semibold"
            >
              <UserPlus className="w-4 h-4" /> Add Creator
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-[12.5px] font-semibold border-y border-[var(--border-default)]">
                  <th className="py-3 px-4">Creator</th>
                  <th className="py-3 px-4">Role / Plan</th>
                  <th className="py-3 px-4">Followers</th>
                  <th className="py-3 px-4">Engagement</th>
                  <th className="py-3 px-4">Verified</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-end">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-default)] text-[13px]">
                {loading && users.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" /> Loading creators...
                      </span>
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-xs text-[var(--text-muted)]">
                      {error ? 'Could not load creators.' : 'No creators found.'}
                    </td>
                  </tr>
                ) : (
                  filtered.map((user) => (
                    <tr key={user.id} className="hover:bg-[var(--surface-subtle)]/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                          {user.name}
                          {user.verified && <BadgeCheck className="w-4 h-4 text-[#5f03ff] dark:text-[#a78bfa]" />}
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)]">
                          {user.handle} {user.email ? `• ${user.email}` : ''}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-[var(--text-primary)] font-medium">{user.role || '—'}</div>
                        <div className="text-[11.5px] text-[#5f03ff] dark:text-[#a78bfa]">{user.plan}</div>
                      </td>
                      <td className="py-3 px-4 font-medium text-[var(--text-primary)]">{user.followers}</td>
                      <td className="py-3 px-4 text-[var(--text-secondary)]">{user.engagement}</td>
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          disabled={user.status === 'Deleted'}
                          onClick={() =>
                            dispatch(toggleUserVerificationAsync({ id: user.id, verified: !user.verified }))
                          }
                          className={`px-2.5 py-1 rounded-[8px] text-[11.5px] font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none ${
                            user.verified
                              ? 'bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa]'
                              : 'bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {user.verified ? 'Verified' : 'Verify Now'}
                        </button>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                            user.status === 'Active'
                              ? 'bg-emerald-500/10 text-emerald-500'
                              : user.status === 'Pending'
                              ? 'bg-amber-500/10 text-amber-500'
                              : 'bg-rose-500/10 text-rose-500'
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-end space-x-1.5">
                        <button
                          type="button"
                          disabled={user.status === 'Deleted'}
                          onClick={() =>
                            dispatch(
                              updateUserStatusAsync({
                                id: user.id,
                                status: user.status === 'Active' ? 'Suspended' : 'Active',
                              })
                            )
                          }
                          title={user.status === 'Active' ? 'Suspend' : 'Activate'}
                          className="p-1.5 rounded-[8px] hover:bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-amber-500 disabled:opacity-40 disabled:pointer-events-none"
                        >
                          {user.status === 'Active' ? (
                            <ShieldBan className="w-4 h-4" />
                          ) : (
                            <CheckCircle className="w-4 h-4 text-emerald-500" />
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={user.status === 'Deleted'}
                          onClick={() => dispatch(deleteUserAsync(user.id))}
                          title="Delete user"
                          className="p-1.5 rounded-[8px] hover:bg-rose-500/10 text-[var(--text-secondary)] hover:text-rose-500 disabled:opacity-40 disabled:pointer-events-none"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="infliq-card p-5">
          <h3 className="text-[15px] font-bold mb-4">Pending Verification Applications</h3>
          {verificationRequests.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)] py-6 text-center">
              No pending verification requests.
            </p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {verificationRequests.map((req) => {
                const reqId = req.id || req._id;
                return (
                  <div key={reqId} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-[13.5px]">
                        {req.full_name || req.name || req.user?.name || req.username || 'Creator'}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {req.category || req.reason || req.email || reqId}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(reviewVerificationRequestAsync({ id: reqId, status: 'approved' }))
                        }
                        className="px-3 py-1.5 rounded-[8px] bg-emerald-500/10 text-emerald-500 text-xs font-semibold hover:bg-emerald-500/20"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(reviewVerificationRequestAsync({ id: reqId, status: 'rejected' }))
                        }
                        className="px-3 py-1.5 rounded-[8px] bg-rose-500/10 text-rose-500 text-xs font-semibold hover:bg-rose-500/20"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Add Creator Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <div className="infliq-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-[var(--text-primary)]">Add New INFLIQ Creator</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="p-1 text-[var(--text-muted)]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-3.5">
              <input
                type="text"
                required
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-[13px] focus:border-[#5f03ff] focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="@handle"
                value={form.handle}
                onChange={(e) => setForm({ ...form, handle: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-[13px] focus:border-[#5f03ff] focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Email address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-[13px] focus:border-[#5f03ff] focus:outline-none"
              />
              <div>
                <select
                  value={form.plan}
                  onChange={(e) => setForm({ ...form, plan: e.target.value })}
                  className="w-full px-3 py-2.5 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-[13px]"
                >
                  <option value="Starter">Starter</option>
                  <option value="Creator Pro">Creator Pro</option>
                  <option value="Brand Studio">Brand Studio</option>
                  <option value="Enterprise">Enterprise</option>
                </select>
              </div>
              <input
                type="text"
                placeholder="Region (e.g. London, UK)"
                value={form.region}
                onChange={(e) => setForm({ ...form, region: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-[13px] focus:border-[#5f03ff] focus:outline-none"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-[10px] bg-[var(--surface-subtle)] text-[13px] font-medium"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 infliq-btn-primary text-[13px] font-semibold">
                  Create Creator
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
