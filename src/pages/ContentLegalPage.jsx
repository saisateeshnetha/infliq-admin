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
    version: '1.0',
    status: 'published',
    content: '',
  });
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: 'General', order: 1 });
  const [topicForm, setTopicForm] = useState({
    slug: '',
    title: '',
    category: 'General',
    summary: '',
    content: '',
  });
  const [aboutForm, setAboutForm] = useState({
    headline: '',
    description: '',
    supportEmail: '',
    webVersion: '',
    mobileVersion: '',
  });
  const [aboutSaved, setAboutSaved] = useState(false);
  const [bannerForm, setBannerForm] = useState({
    title: '',
    subtitle: '',
    imageUrl: '',
    actionUrl: '',
    placement: 'home',
    active: true,
  });
  const [configText, setConfigText] = useState('{}');
  const [configSaved, setConfigSaved] = useState(false);

  useEffect(() => {
    dispatch(fetchPolicies());
    dispatch(fetchFaqs());
    dispatch(fetchHelpTopics());
    dispatch(fetchBanners());
    dispatch(fetchAppConfig()).then((res) => {
      if (fetchAppConfig.fulfilled.match(res) && res.payload) {
        setConfigText(JSON.stringify(res.payload, null, 2));
      }
    });
    dispatch(fetchAboutContent()).then((res) => {
      if (fetchAboutContent.fulfilled.match(res) && res.payload) {
        setAboutForm({
          headline: res.payload.headline || '',
          description: res.payload.description || '',
          supportEmail: res.payload.supportEmail || '',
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
        version: full.version || '1.0',
        status: full.status || (full.published ? 'published' : 'draft'),
        content: full.content || full.body || '',
      });
    } else {
      setPolicyForm({ slug: '', title: '', version: '1.0', status: 'published', content: '' });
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
            order: item.order ?? 1,
          }
        : { question: '', answer: '', category: 'General', order: faqs.length + 1 }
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
            category: item.category || 'General',
            summary: item.summary || '',
            content: item.content || item.body || '',
          }
        : { slug: '', title: '', category: 'General', summary: '', content: '' }
    );
    setModalMode('topic');
  };

  const openBannerModal = (item = null) => {
    setEditingItem(item);
    setBannerForm(
      item
        ? {
            title: item.title || '',
            subtitle: item.subtitle || '',
            imageUrl: item.imageUrl || '',
            actionUrl: item.actionUrl || '',
            placement: item.placement || 'home',
            active: Boolean(item.active ?? true),
          }
        : { title: '', subtitle: '', imageUrl: '', actionUrl: '', placement: 'home', active: true }
    );
    setModalMode('banner');
  };

  const handleSavePolicy = async (e) => {
    e.preventDefault();
    const action = editingItem
      ? updatePolicyAsync({ slug: editingItem.slug, data: policyForm })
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
    const action = editingItem
      ? updateHelpTopicAsync({
          id: editingItem.id || editingItem._id || editingItem.slug,
          data: topicForm,
        })
      : createHelpTopicAsync(topicForm);
    const res = await dispatch(action);
    if (!res.error) setModalMode(null);
  };

  const handleSaveBanner = async (e) => {
    e.preventDefault();
    const action = editingItem
      ? updateBannerAsync({ id: editingItem.id || editingItem._id, data: bannerForm })
      : createBannerAsync(bannerForm);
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
    try {
      const parsed = JSON.parse(configText);
      const res = await dispatch(updateAppConfigAsync(parsed));
      if (updateAppConfigAsync.fulfilled.match(res)) {
        setConfigSaved(true);
        setTimeout(() => setConfigSaved(false), 2500);
      }
    } catch {
      // invalid JSON ignored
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
                        Slug: {p.slug} • v{p.version || '1.0'} • {p.status || 'published'}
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
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5">{t.summary || t.content}</p>
                        <span className="inline-block mt-1 text-[11px] text-[var(--text-muted)]">
                          {t.category || 'General'} {t.slug ? `• ${t.slug}` : ''}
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
            <h3 className="text-[15px] font-bold">Promotional &amp; Announcement Banners</h3>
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
                        {b.placement || 'home'} • {b.active ? 'Active' : 'Inactive'}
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
          <h3 className="text-[15px] font-bold">Mobile &amp; Web App Config (JSON)</h3>
          {configSaved && (
            <div className="p-2.5 rounded-[10px] bg-emerald-500/10 text-emerald-600 text-xs font-semibold">
              App config updated!
            </div>
          )}
          <textarea
            rows={10}
            value={configText}
            onChange={(e) => setConfigText(e.target.value)}
            className="w-full p-3.5 rounded-[10px] bg-[var(--surface-subtle)] border border-[var(--border-default)] font-mono text-xs"
          />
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
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Version (e.g. 1.0)"
                  value={policyForm.version}
                  onChange={(e) => setPolicyForm({ ...policyForm, version: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
                />
                <select
                  value={policyForm.status}
                  onChange={(e) => setPolicyForm({ ...policyForm, status: e.target.value })}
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
                placeholder="Category"
                value={topicForm.category}
                onChange={(e) => setTopicForm({ ...topicForm, category: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="text"
                placeholder="Short Summary"
                value={topicForm.summary}
                onChange={(e) => setTopicForm({ ...topicForm, summary: e.target.value })}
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
                placeholder="Subtitle"
                value={bannerForm.subtitle}
                onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="text"
                placeholder="Image URL"
                value={bannerForm.imageUrl}
                onChange={(e) => setBannerForm({ ...bannerForm, imageUrl: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <input
                type="text"
                placeholder="Action URL"
                value={bannerForm.actionUrl}
                onChange={(e) => setBannerForm({ ...bannerForm, actionUrl: e.target.value })}
                className="w-full px-3.5 py-2 bg-[var(--surface-subtle)] border border-[var(--border-default)] rounded-[10px] text-sm"
              />
              <label className="flex items-center gap-2 text-xs font-medium">
                <input
                  type="checkbox"
                  checked={bannerForm.active}
                  onChange={(e) => setBannerForm({ ...bannerForm, active: e.target.checked })}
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
