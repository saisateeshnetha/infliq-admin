import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import { BadgeCheck, UserPlus, Trash2, ShieldBan, CheckCircle } from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import { toggleVerifyUser, updateUserStatus, addUser, deleteUser } from '../store/slices/usersSlice';

export default function UsersPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const users = useSelector((state) => state.users.items);

  const [statusFilter, setStatusFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    handle: '',
    email: '',
    role: 'Creator',
    plan: 'Creator Pro',
    region: 'London, UK',
  });

  const filtered = users.filter((u) => {
    const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.handle.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    dispatch(addUser(form));
    setForm({
      name: '',
      handle: '',
      email: '',
      role: 'Creator',
      plan: 'Creator Pro',
      region: 'London, UK',
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Users & Creators" />

      <div className="infliq-card p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Active', 'Pending', 'Suspended'].map((tab) => (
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
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-[var(--surface-subtle)]/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                      {user.name}
                      {user.verified && <BadgeCheck className="w-4 h-4 text-[#5f03ff] dark:text-[#a78bfa]" />}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">
                      {user.handle} • {user.email}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-[var(--text-primary)] font-medium">{user.role}</div>
                    <div className="text-[11.5px] text-[#5f03ff] dark:text-[#a78bfa]">{user.plan}</div>
                  </td>
                  <td className="py-3 px-4 font-medium text-[var(--text-primary)]">{user.followers}</td>
                  <td className="py-3 px-4 text-[var(--text-secondary)]">{user.engagement}</td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => dispatch(toggleVerifyUser(user.id))}
                      className={`px-2.5 py-1 rounded-[8px] text-[11.5px] font-medium transition-colors ${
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
                      onClick={() =>
                        dispatch(
                          updateUserStatus({
                            id: user.id,
                            status: user.status === 'Suspended' ? 'Active' : 'Suspended',
                          })
                        )
                      }
                      title={user.status === 'Suspended' ? 'Activate' : 'Suspend'}
                      className="p-1.5 rounded-[8px] hover:bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-amber-500"
                    >
                      {user.status === 'Suspended' ? (
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <ShieldBan className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch(deleteUser(user.id))}
                      title="Delete user"
                      className="p-1.5 rounded-[8px] hover:bg-rose-500/10 text-[var(--text-secondary)] hover:text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Creator Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <div className="infliq-card w-full max-w-md p-6">
            <h3 className="text-[16px] font-bold text-[var(--text-primary)] mb-4">Add New INFLIQ Creator</h3>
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
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={form.plan}
                  onChange={(e) => setForm({ ...form, plan: e.target.value })}
                  className="px-3.5 py-2.5 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-[13px] focus:border-[#5f03ff] focus:outline-none"
                >
                  <option>Starter</option>
                  <option>Creator Pro</option>
                  <option>Brand Studio</option>
                  <option>Enterprise</option>
                </select>
                <input
                  type="text"
                  placeholder="Region"
                  value={form.region}
                  onChange={(e) => setForm({ ...form, region: e.target.value })}
                  className="px-3.5 py-2.5 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-[13px] focus:border-[#5f03ff] focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-[10px] text-[13px] text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 infliq-btn-primary text-[13px] font-semibold"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
