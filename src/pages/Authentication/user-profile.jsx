import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Breadcrumb from '../../components/Common/Breadcrumb';
import { fetchAdminProfile, updateProfile } from '../../store/slices/authSlice';

export default function UserProfile() {
  const dispatch = useDispatch();
  const { adminUser, loading, error } = useSelector((state) => state.auth);
  const { activeTenant } = useSelector((state) => state.layout);

  const [name, setName] = useState(adminUser.name || '');
  const [location, setLocation] = useState(adminUser.location || '');
  const [workspace, setWorkspace] = useState(adminUser.workspace || activeTenant || '');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    dispatch(fetchAdminProfile()).then((res) => {
      if (fetchAdminProfile.fulfilled.match(res) && res.payload) {
        setName(res.payload.name || '');
        setLocation(res.payload.location || '');
        setWorkspace(res.payload.workspace || activeTenant || '');
      }
    });
  }, [dispatch, activeTenant]);

  const handleSave = async (e) => {
    e.preventDefault();
    const res = await dispatch(updateProfile({ name, location, workspace }));
    if (updateProfile.fulfilled.match(res)) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumb title="Profile" breadcrumbItem="User Profile" />

      <div className="infliq-card p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-[#5f03ff] text-white font-bold text-xl flex items-center justify-center shrink-0">
          {adminUser.avatar || 'AD'}
        </div>
        <div className="space-y-1 flex-1">
          <h2 className="text-lg font-bold">{adminUser.name || 'Admin'}</h2>
          <p className="text-sm text-[var(--text-secondary)]">{adminUser.email}</p>
          <div className="flex flex-wrap gap-2 pt-1 text-xs">
            {adminUser.role && (
              <span className="px-2.5 py-1 rounded-full bg-[var(--brand-subtle)] text-[#5f03ff] dark:text-[#a78bfa] font-semibold">
                {adminUser.role}
              </span>
            )}
            {(adminUser.workspace || activeTenant) && (
              <span className="px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--text-secondary)]">
                {adminUser.workspace || activeTenant}
              </span>
            )}
            {adminUser.location && (
              <span className="px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--text-secondary)]">
                {adminUser.location}
              </span>
            )}
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="infliq-card p-6 max-w-xl space-y-4">
        <h3 className="text-[15px] font-bold">Update Admin Profile</h3>
        {error && (
          <div className="p-2.5 rounded-[10px] bg-rose-500/10 text-rose-500 text-xs font-semibold">
            {error}
          </div>
        )}
        {saved && (
          <div className="p-2.5 rounded-[10px] bg-emerald-500/10 text-emerald-600 text-xs font-semibold">
            Profile updated via API and persisted!
          </div>
        )}
        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-10 px-3.5 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full h-10 px-3.5 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Workspace</label>
          <input
            type="text"
            value={workspace}
            onChange={(e) => setWorkspace(e.target.value)}
            className="w-full h-10 px-3.5 rounded-[12px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2 infliq-btn-primary text-xs font-semibold disabled:opacity-60"
        >
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
