import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useOutletContext } from 'react-router-dom';
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  X,
  FileText,
  HelpCircle,
  LifeBuoy,
  Info,
  Image as ImageIcon,
  Sliders,
} from 'lucide-react';
import Breadcrumb from '../components/Common/Breadcrumb';
import {
  fetchPolicies,
  fetchPolicyBySlug,
  createPolicyAsync,
  updatePolicyAsync,
  deletePolicyAsync,
  fetchFaqs,
  createFaqAsync,
  updateFaqAsync,
  deleteFaqAsync,
  fetchHelpTopics,
  createHelpTopicAsync,
  updateHelpTopicAsync,
  deleteHelpTopicAsync,
  fetchAboutContent,
  updateAboutContentAsync,
  fetchAppConfig,
  updateAppConfigAsync,
  fetchBanners,
  createBannerAsync,
  updateBannerAsync,
  deleteBannerAsync,
} from '../store/slices/cmsSlice';

const APP_CONFIG_FIELDS = [
  { name: 'maintenanceMessage', label: 'Maintenance message', wide: true },
  { name: 'androidMinVersion', label: 'Android minimum version' },
  { name: 'androidLatestVersion', label: 'Android latest version' },
  { name: 'iosMinVersion', label: 'iOS minimum version' },
  { name: 'iosLatestVersion', label: 'iOS latest version' },
  { name: 'playStoreUrl', label: 'Play Store URL', wide: true },
  { name: 'appStoreUrl', label: 'App Store URL', wide: true },
];

// GET nests versions under android/ios; PATCH takes flat field names.
function toAppConfigForm(c = {}) {
  return {
    maintenanceMode: Boolean(c.maintenanceMode),
    maintenanceMessage: c.maintenanceMessage || '',
    androidMinVersion: c.androidMinVersion ?? c.android?.minVersion ?? '',
    androidLatestVersion: c.androidLatestVersion ?? c.android?.latestVersion ?? '',
    iosMinVersion: c.iosMinVersion ?? c.ios?.minVersion ?? '',
    iosLatestVersion: c.iosLatestVersion ?? c.ios?.latestVersion ?? '',
    playStoreUrl: c.playStoreUrl ?? c.android?.storeUrl ?? '',
    appStoreUrl: c.appStoreUrl ?? c.ios?.storeUrl ?? '',
  };
}

// ISO timestamp -> value for a datetime-local input, in the admin's own timezone
function toLocalInput(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function toBannerForm(b = {}) {
  return {
    title: b.title || '',
    message: b.message || '',
    ctaLabel: b.ctaLabel || '',
    ctaUrl: b.ctaUrl || '',
    platform: b.platform || 'all',
    severity: b.severity || 'info',
    isDismissible: b.isDismissible ?? true,
    startsAt: toLocalInput(b.startsAt),
    endsAt: toLocalInput(b.endsAt),
    isActive: b.isActive ?? true,
  };
}

export default function ContentLegalPage() {
  const dispatch = useDispatch();
  const { searchQuery = '' } = useOutletContext() || {};
  const { policies, faqs, helpTopics, banners, loading, error } = useSelector((state) => state.cms);

  const [activeTab, setActiveTab] = useState('policies');
  const [modalMode, setModalMode] = useState(null); // 'policy' | 'faq' | 'topic' | 'banner'
  const [editingItem, setEditingItem] = useState(null);

  const [policyForm, setPolicyForm] = useState({
    slug: '',
    title: '',
    subtitle: '',
    version: '1.0',
    isPublished: true,
    content: '',
  });
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: 'General', sortOrder: 1 });
  const [topicForm, setTopicForm] = useState({
    slug: '',
    title: '',
    description: '',
    content: '',
  });
  const [aboutForm, setAboutForm] = useState({
    headline: '',
    description: '',
    supportEmail: '',
    websiteUrl: '',
    webVersion: '',
    mobileVersion: '',
  });
  const [aboutSaved, setAboutSaved] = useState(false);
  const [bannerForm, setBannerForm] = useState(() => toBannerForm());
  const [configForm, setConfigForm] = useState(() => toAppConfigForm());
  const [configSaved, setConfigSaved] = useState(false);

  useEffect(() => {
    dispatch(fetchPolicies());
    dispatch(fetchFaqs());
    dispatch(fetchHelpTopics());
    dispatch(fetchBanners());
    dispatch(fetchAppConfig()).then((res) => {
      if (fetchAppConfig.fulfilled.match(res) && res.payload) {
        setConfigForm(toAppConfigForm(res.payload));
      }
    });
    dispatch(fetchAboutContent()).then((res) => {
      if (fetchAboutContent.fulfilled.match(res) && res.payload) {
        setAboutForm({
          headline: res.payload.headline || '',
          description: res.payload.description || '',
          supportEmail: res.payload.supportEmail || '',
          websiteUrl: res.payload.websiteUrl || '',
          webVersion: res.payload.webVersion || '',
          mobileVersion: res.payload.mobileVersion || '',
        });
      }
    });
  }, [dispatch]);

  const q = searchQuery.toLowerCase();

  const openPolicyModal = async (item = null) => {
    setEditingItem(item);
    if (item?.slug) {
      const res = await dispatch(fetchPolicyBySlug(item.slug));
      const full = fetchPolicyBySlug.fulfilled.match(res) && res.payload ? res.payload : item;
      setPolicyForm({
        slug: full.slug || '',
        title: full.title || '',
        subtitle: full.subtitle || '',
        version: full.version || '1.0',
        isPublished: Boolean(full.isPublished ?? true),
        content: full.content || full.body || '',
      });
    } else {
      setPolicyForm({ slug: '', title: '', subtitle: '', version: '1.0', isPublished: true, content: '' });
    }
    setModalMode('policy');
  };

  const openFaqModal = (item = null) => {
    setEditingItem(item);
    setFaqForm(
      item
        ? {
            question: item.question || '',
            answer: item.answer || '',
            category: item.category || 'General',
            sortOrder: item.sortOrder ?? 1,
          }
        : { question: '', answer: '', category: 'General', sortOrder: faqs.length + 1 }
    );
    setModalMode('faq');
  };

  const openTopicModal = (item = null) => {
    setEditingItem(item);
    setTopicForm(
      item
        ? {
            slug: item.slug || '',
            title: item.title || '',
            description: item.description || '',
            content: item.content || item.body || '',
          }
        : { slug: '', title: '', description: '', content: '' }
    );
    setModalMode('topic');
  };

  const openBannerModal = (item = null) => {
    setEditingItem(item);
    setBannerForm(toBannerForm(item || {}));
    setModalMode('banner');
  };

  const handleSavePolicy = async (e) => {
    e.preventDefault();
    const { slug: _slug, ...changes } = policyForm;
    const action = editingItem
      ? updatePolicyAsync({ slug: editingItem.slug, data: changes })
      : createPolicyAsync(policyForm);
    const res = await dispatch(action);
    if (!res.error) setModalMode(null);
  };

  const handleSaveFaq = async (e) => {
    e.preventDefault();
    const action = editingItem
      ? updateFaqAsync({ id: editingItem.id || editingItem._id, data: faqForm })
      : createFaqAsync(faqForm);
    const res = await dispatch(action);
    if (!res.error) setModalMode(null);
  };

  const handleSaveTopic = async (e) => {
    e.preventDefault();
    const { slug: _slug, ...changes } = topicForm;
    const action = editingItem
      ? updateHelpTopicAsync({
          id: editingItem.id || editingItem._id || editingItem.slug,
          data: changes,
        })
      : createHelpTopicAsync(topicForm);
    const res = await dispatch(action);
    if (!res.error) setModalMode(null);
  };

  const handleSaveBanner = async (e) => {
    e.preventDefault();
    const { startsAt, endsAt, ...rest } = bannerForm;
    const data = {
      ...rest,
      ...(startsAt ? { startsAt: new Date(startsAt).toISOString() } : {}),
      endsAt: endsAt ? new Date(endsAt).toISOString() : null,
    };
    const action = editingItem
      ? updateBannerAsync({ id: editingItem.id || editingItem._id, data })
      : createBannerAsync(data);
    const res = await dispatch(action);
    if (!res.error) setModalMode(null);
  };

  const handleSaveAbout = async (e) => {
    e.preventDefault();
    const res = await dispatch(updateAboutContentAsync(aboutForm));
    if (updateAboutContentAsync.fulfilled.match(res)) {
      setAboutSaved(true);
      setTimeout(() => setAboutSaved(false), 2500);
    }
  };

  const handleSaveAppConfig = async (e) => {
    e.preventDefault();
    const res = await dispatch(updateAppConfigAsync(configForm));
    if (updateAppConfigAsync.fulfilled.match(res)) {
      setConfigSaved(true);
      setTimeout(() => setConfigSaved(false), 2500);
    }
  };

  return (
    <div className="space-y-5">
      <Breadcrumb title="INFLIQ Modules" breadcrumbItem="Content, Legal & Help CMS" />

      {error && (
        <div className="p-3 rounded-[12px] bg-rose-500/10 text-rose-500 text-xs font-medium">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {[
          { key: 'policies', label: `Legal & Policies (${policies.length})`, icon: FileText },
          { key: 'faqs', label: `FAQs (${faqs.length})`, icon: HelpCircle },
          { key: 'topics', label: `Help Topics (${helpTopics.length})`, icon: LifeBuoy },
          { key: 'banners', label: `Banners (${banners.length})`, icon: ImageIcon },
          { key: 'about', label: 'About INFLIQ', icon: Info },
          { key: 'appConfig', label: 'App Config', icon: Sliders },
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

      {/* Policies Tab */}
      {activeTab === 'policies' && (
        <div className="infliq-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-bold">Legal &amp; Policy Documents</h3>
            <button
              type="button"
              onClick={() => openPolicyModal()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 infliq-btn-primary text-xs font-semibold"
            >
              <Plus className="w-4 h-4" /> New Policy
            </button>
          </div>
          {loading && policies.length === 0 ? (
            <div className="py-8 text-center text-xs text-[var(--text-muted)]">
              <Loader2 className="w-4 h-4 animate-spin inline me-1" /> Loading policies...
            </div>
          ) : policies.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">No policy documents found.</p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {policies
                .filter((p) => !q || String(p.title).toLowerCase().includes(q) || String(p.slug).toLowerCase().includes(q))
                .map((p) => (
                  <div key={p.slug || p.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-semibold text-[13.5px]">{p.title}</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        Slug: {p.slug} • v{p.version || '1.0'} • {p.isPublished === false ? 'draft' : 'published'}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openPolicyModal(p)}
                        className="p-1.5 rounded-[8px] hover:bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => dispatch(deletePolicyAsync(p.slug))}
                        className="p-1.5 rounded-[8px] hover:bg-rose-500/10 text-rose-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {/* FAQs Tab */}
      {activeTab === 'faqs' && (
        <div className="infliq-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-bold">Settings FAQs</h3>
            <button
              type="button"
              onClick={() => openFaqModal()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 infliq-btn-primary text-xs font-semibold"
            >
              <Plus className="w-4 h-4" /> Add FAQ
            </button>
          </div>
          {faqs.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">No FAQs found.</p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {faqs
                .filter((f) => !q || String(f.question).toLowerCase().includes(q))
                .map((f) => {
                  const id = f.id || f._id;
                  return (
                    <div key={id} className="py-3.5 flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-[13.5px]">{f.question}</div>
                        <p className="text-xs text-[var(--text-secondary)] mt-1">{f.answer}</p>
                        <span className="inline-block mt-1 text-[11px] text-[var(--text-muted)]">
                          Category: {f.category || 'General'}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openFaqModal(f)}
                          className="p-1.5 rounded-[8px] hover:bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => dispatch(deleteFaqAsync(id))}
                          className="p-1.5 rounded-[8px] hover:bg-rose-500/10 text-rose-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      )}

      {/* Help Topics Tab */}
      {activeTab === 'topics' && (
        <div className="infliq-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-bold">Help Center Support Topics</h3>
            <button
              type="button"
              onClick={() => openTopicModal()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 infliq-btn-primary text-xs font-semibold"
            >
              <Plus className="w-4 h-4" /> Add Topic
            </button>
          </div>
          {helpTopics.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">No help topics found.</p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {helpTopics
                .filter((t) => !q || String(t.title).toLowerCase().includes(q))
                .map((t) => {
                  const id = t.id || t._id || t.slug;
                  return (
                    <div key={id} className="py-3.5 flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-[13.5px]">{t.title}</div>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5">{t.description || t.content}</p>
                        <span className="inline-block mt-1 text-[11px] text-[var(--text-muted)]">
                          {t.slug}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => openTopicModal(t)}
                          className="p-1.5 rounded-[8px] hover:bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => dispatch(deleteHelpTopicAsync(id))}
                          className="p-1.5 rounded-[8px] hover:bg-rose-500/10 text-rose-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      )}

      {/* Banners Tab */}
      {activeTab === 'banners' && (
        <div className="infliq-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[15px] font-bold">Announcement Banners</h3>
            <button
              type="button"
              onClick={() => openBannerModal()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 infliq-btn-primary text-xs font-semibold"
            >
              <Plus className="w-4 h-4" /> New Banner
            </button>
          </div>
          {banners.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--text-muted)]">No banners configured.</p>
          ) : (
            <div className="divide-y divide-[var(--border-default)]">
              {banners.map((b) => {
                const id = b.id || b._id;
                return (
                  <div key={id} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-semibold text-[13.5px]">{b.title}</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {b.platform} • {b.severity} • {b.isActive ? 'Active' : 'Inactive'}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openBannerModal(b)}
                        className="p-1.5 rounded-[8px] hover:bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => dispatch(deleteBannerAsync(id))}
                        className="p-1.5 rounded-[8px] hover:bg-rose-500/10 text-rose-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* About INFLIQ Tab */}
      {activeTab === 'about' && (
        <form onSubmit={handleSaveAbout} className="infliq-card p-6 max-w-2xl space-y-4">
          <h3 className="text-[15px] font-bold">About INFLIQ Banner &amp; Versions</h3>
          {aboutSaved && (
            <div className="p-2.5 rounded-[10px] bg-emerald-500/10 text-emerald-600 text-xs font-semibold">
              About INFLIQ updated!
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Headline</label>
            <input
              type="text"
              value={aboutForm.headline}
              onChange={(e) => setAboutForm({ ...aboutForm, headline: e.target.value })}
              className="w-full h-10 px-3.5 rounded-[10px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Description</label>
            <textarea
              rows={3}
              value={aboutForm.description}
              onChange={(e) => setAboutForm({ ...aboutForm, description: e.target.value })}
              className="w-full p-3.5 rounded-[10px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Website URL</label>
            <input
              type="url"
              value={aboutForm.websiteUrl}
              onChange={(e) => setAboutForm({ ...aboutForm, websiteUrl: e.target.value })}
              className="w-full h-10 px-3.5 rounded-[10px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Support Email</label>
              <input
                type="email"
                value={aboutForm.supportEmail}
                onChange={(e) => setAboutForm({ ...aboutForm, supportEmail: e.target.value })}
                className="w-full h-10 px-3 rounded-[10px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Web Version</label>
              <input
                type="text"
                value={aboutForm.webVersion}
                onChange={(e) => setAboutForm({ ...aboutForm, webVersion: e.target.value })}
                className="w-full h-10 px-3 rounded-[10px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-muted)] mb-1">Mobile Version</label>
              <input
                type="text"
                value={aboutForm.mobileVersion}
                onChange={(e) => setAboutForm({ ...aboutForm, mobileVersion: e.target.value })}
                className="w-full h-10 px-3 rounded-[10px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm"
              />
            </div>
          </div>
          <button type="submit" className="px-5 py-2 infliq-btn-primary text-xs font-semibold">
            Save About Info
          </button>
        </form>
      )}

      {/* App Config Tab */}
      {activeTab === 'appConfig' && (
        <form onSubmit={handleSaveAppConfig} className="infliq-card p-6 max-w-2xl space-y-4">
          <h3 className="text-[15px] font-bold">Mobile &amp; Web App Config</h3>
          {configSaved && (
            <div className="p-2.5 rounded-[10px] bg-emerald-500/10 text-emerald-600 text-xs font-semibold">
              App config updated!
            </div>
          )}
          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={configForm.maintenanceMode}
              onChange={(e) => setConfigForm({ ...configForm, maintenanceMode: e.target.checked })}
            />
            Maintenance mode
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {APP_CONFIG_FIELDS.map((field) => (
              <label
                key={field.name}
                className={`block text-xs font-semibold text-[var(--text-muted)] ${field.wide ? 'sm:col-span-2' : ''}`}
              >
                {field.label}
                <input
                  type="text"
                  value={configForm[field.name]}
                  onChange={(e) => setConfigForm({ ...configForm, [field.name]: e.target.value })}
                  className="mt-1 w-full h-10 px-3 rounded-[10px] bg-[var(--surface-subtle)] border border-[var(--border-default)] text-sm font-normal text-[var(--text-primary)]"
                />
              </label>
            ))}
          </div>
          <button type="submit" className="px-5 py-2 infliq-btn-primary text-xs font-semibold">
            Save App Config
          </button>
        </form>
      )}

      {/* Modals */}
      {modalMode === 'policy' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <div className="infliq-card w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold">{editingItem ? 'Edit Policy' : 'New Policy'}</h3>
              <button type="button" onClick={() => setModalMode(null)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleSavePolicy} className="space-y-3">
              <input
                type="text"
                required
                disabled={Boolean(editingItem)}
                placeholder="Slug (e.g. privacy-policy)"
                value={policyForm.slug}
                onChange={(e) => setPolicyForm({ ...policyForm, slug: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm disabled:opacity-60"
              />
              <input
                type="text"
                required
                placeholder="Title"
                value={policyForm.title}
                onChange={(e) => setPolicyForm({ ...policyForm, title: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="text"
                placeholder="Subtitle"
                value={policyForm.subtitle}
                onChange={(e) => setPolicyForm({ ...policyForm, subtitle: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Version (e.g. 1.0)"
                  value={policyForm.version}
                  onChange={(e) => setPolicyForm({ ...policyForm, version: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
                />
                <select
                  value={policyForm.isPublished ? 'published' : 'draft'}
                  onChange={(e) => setPolicyForm({ ...policyForm, isPublished: e.target.value === 'published' })}
                  className="w-full px-3 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <textarea
                rows={5}
                required
                placeholder="Policy content (Markdown / HTML)"
                value={policyForm.content}
                onChange={(e) => setPolicyForm({ ...policyForm, content: e.target.value })}
                className="w-full p-3 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setModalMode(null)} className="px-4 py-2 rounded-[10px] bg-[var(--surface-subtle)] text-xs font-medium">Cancel</button>
                <button type="submit" className="px-4 py-2 infliq-btn-primary text-xs font-semibold">Save Policy</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalMode === 'faq' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <div className="infliq-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold">{editingItem ? 'Edit FAQ' : 'Add FAQ'}</h3>
              <button type="button" onClick={() => setModalMode(null)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleSaveFaq} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Question"
                value={faqForm.question}
                onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <textarea
                rows={4}
                required
                placeholder="Answer"
                value={faqForm.answer}
                onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                className="w-full p-3 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="text"
                placeholder="Category"
                value={faqForm.category}
                onChange={(e) => setFaqForm({ ...faqForm, category: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="number"
                min={1}
                aria-label="Sort order"
                placeholder="Sort order"
                value={faqForm.sortOrder}
                onChange={(e) => setFaqForm({ ...faqForm, sortOrder: Number(e.target.value) })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setModalMode(null)} className="px-4 py-2 rounded-[10px] bg-[var(--surface-subtle)] text-xs font-medium">Cancel</button>
                <button type="submit" className="px-4 py-2 infliq-btn-primary text-xs font-semibold">Save FAQ</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalMode === 'topic' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <div className="infliq-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold">{editingItem ? 'Edit Help Topic' : 'Add Help Topic'}</h3>
              <button type="button" onClick={() => setModalMode(null)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleSaveTopic} className="space-y-3">
              <input
                type="text"
                required
                disabled={Boolean(editingItem)}
                placeholder="Slug (e.g. account-security)"
                value={topicForm.slug}
                onChange={(e) => setTopicForm({ ...topicForm, slug: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="text"
                required
                placeholder="Title"
                value={topicForm.title}
                onChange={(e) => setTopicForm({ ...topicForm, title: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="text"
                placeholder="Short description"
                value={topicForm.description}
                onChange={(e) => setTopicForm({ ...topicForm, description: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <textarea
                rows={4}
                required
                placeholder="Help article content"
                value={topicForm.content}
                onChange={(e) => setTopicForm({ ...topicForm, content: e.target.value })}
                className="w-full p-3 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setModalMode(null)} className="px-4 py-2 rounded-[10px] bg-[var(--surface-subtle)] text-xs font-medium">Cancel</button>
                <button type="submit" className="px-4 py-2 infliq-btn-primary text-xs font-semibold">Save Topic</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalMode === 'banner' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]">
          <div className="infliq-card w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold">{editingItem ? 'Edit Banner' : 'New Banner'}</h3>
              <button type="button" onClick={() => setModalMode(null)}><X className="w-4 h-4" /></button>
            </div>
            <form onSubmit={handleSaveBanner} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Banner Title"
                value={bannerForm.title}
                onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="text"
                placeholder="Message"
                value={bannerForm.message}
                onChange={(e) => setBannerForm({ ...bannerForm, message: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="text"
                placeholder="Button label (optional)"
                value={bannerForm.ctaLabel}
                onChange={(e) => setBannerForm({ ...bannerForm, ctaLabel: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="text"
                placeholder="Button link (optional)"
                value={bannerForm.ctaUrl}
                onChange={(e) => setBannerForm({ ...bannerForm, ctaUrl: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-semibold text-[var(--text-muted)]">
                  Platform
                  <select
                    value={bannerForm.platform}
                    onChange={(e) => setBannerForm({ ...bannerForm, platform: e.target.value })}
                    className="mt-1 w-full px-3 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm font-normal capitalize text-[var(--text-primary)]"
                  >
                    <option value="all">all</option>
                    <option value="web">web</option>
                    <option value="mobile">mobile</option>
                  </select>
                </label>
                <label className="block text-xs font-semibold text-[var(--text-muted)]">
                  Severity
                  <select
                    value={bannerForm.severity}
                    onChange={(e) => setBannerForm({ ...bannerForm, severity: e.target.value })}
                    className="mt-1 w-full px-3 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm font-normal capitalize text-[var(--text-primary)]"
                  >
                    <option value="info">info</option>
                    <option value="success">success</option>
                    <option value="warning">warning</option>
                    <option value="critical">critical</option>
                  </select>
                </label>
                <label className="block text-xs font-semibold text-[var(--text-muted)]">
                  Starts
                  <input
                    type="datetime-local"
                    value={bannerForm.startsAt}
                    onChange={(e) => setBannerForm({ ...bannerForm, startsAt: e.target.value })}
                    className="mt-1 w-full px-3 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm font-normal text-[var(--text-primary)]"
                  />
                </label>
                <label className="block text-xs font-semibold text-[var(--text-muted)]">
                  Ends (optional)
                  <input
                    type="datetime-local"
                    value={bannerForm.endsAt}
                    onChange={(e) => setBannerForm({ ...bannerForm, endsAt: e.target.value })}
                    className="mt-1 w-full px-3 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm font-normal text-[var(--text-primary)]"
                  />
                </label>
              </div>
              <label className="flex items-center gap-2 text-xs font-medium">
                <input
                  type="checkbox"
                  checked={bannerForm.isDismissible}
                  onChange={(e) => setBannerForm({ ...bannerForm, isDismissible: e.target.checked })}
                />
                Users can dismiss it
              </label>
              <label className="flex items-center gap-2 text-xs font-medium">
                <input
                  type="checkbox"
                  checked={bannerForm.isActive}
                  onChange={(e) => setBannerForm({ ...bannerForm, isActive: e.target.checked })}
                />
                Active
              </label>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setModalMode(null)} className="px-4 py-2 rounded-[10px] bg-[var(--surface-subtle)] text-xs font-medium">Cancel</button>
                <button type="submit" className="px-4 py-2 infliq-btn-primary text-xs font-semibold">Save Banner</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
