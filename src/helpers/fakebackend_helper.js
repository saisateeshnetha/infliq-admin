import { get, post, patch, del } from './api_helper';
import * as url from './url_helper';

// System Health
export const apiGetSystemHealth = () => get(url.SYSTEM_HEALTH);

// Admin Auth & Profile
export const postBootstrap = (data) => post(url.ADMIN_BOOTSTRAP, data);
export const postLogin = (data) => post(url.POST_LOGIN, data);
export const postRegister = (data) => post(url.POST_REGISTER, data);
export const postForgetPwd = (data) => post(url.POST_PASSWORD_FORGET, data);
export const postUnlock = (data) => post(url.POST_UNLOCK, data);
export const postLogout = () => Promise.resolve({ ok: true });
export const apiGetAdminMe = () => get(url.GET_ADMIN_ME);
export const putEditProfile = (data) => patch(url.PATCH_ADMIN_ME, data);

// Workspaces, Search & Notifications
export const apiGetWorkspaces = () => get(url.GET_WORKSPACES);
export const apiAdminSearch = (q) => get(url.ADMIN_SEARCH, { params: { q } });
export const apiGetNotifications = () => get(url.GET_NOTIFICATIONS);
export const apiMarkAllNotificationsRead = () => patch(url.READ_ALL_NOTIFICATIONS, {});

// Dashboard
export const apiGetDashboard = (period = 'year') =>
  get(url.GET_DASHBOARD, { params: { period: String(period).toLowerCase() } });

// Users & Verification
export const apiGetUsers = (params = {}) => get(url.GET_USERS, { params });
export const apiCreateUser = (data) => post(url.ADD_NEW_USER, data);
export const apiUpdateUserStatus = (id, status) => post(url.USER_STATUS(id), { status });
export const apiToggleUserVerification = (id, data = {}) => post(url.USER_VERIFICATION(id), data);
export const apiDeleteUser = (id) => del(`${url.DELETE_USER}/${encodeURIComponent(id)}`);
export const apiGetVerificationRequests = () => get(url.GET_VERIFICATION_REQUESTS);
export const apiReviewVerificationRequest = (id, data) =>
  post(url.REVIEW_VERIFICATION_REQUEST(id), data);

// Content, Moderation & Reports
export const apiGetPosts = (status = 'all') =>
  get(url.GET_POSTS, { params: { status: String(status).toLowerCase() } });
export const apiModeratePost = (id, action) => patch(url.MODERATE_POST(id), { action });
export const apiRemovePost = (id) => post(url.REMOVE_POST(id), {});
export const apiGetReports = () => get(url.GET_REPORTS);
export const apiResolveReport = (id, data) => post(url.RESOLVE_REPORT(id), data);

// Videos & Live Streams
export const apiGetVideos = () => get(url.GET_VIDEOS);
export const apiUpdateVideo = (id, data) => patch(url.UPDATE_VIDEO(id), data);
export const apiGetLiveStreams = () => get(url.GET_LIVE_STREAMS);
export const apiEndLiveStream = (id) => post(url.TERMINATE_LIVE_STREAM(id), {});

// Events, Hashtags & Communities
export const apiGetEvents = () => get(url.GET_EVENTS);
export const apiUpdateEventStatus = (id, data) => patch(url.UPDATE_EVENT_STATUS(id), data);
export const apiGetHashtags = () => get(url.GET_HASHTAGS);
export const apiPinHashtag = (tag, data = {}) => patch(url.PIN_HASHTAG(tag), data);
export const apiGetCommunities = () => get(url.GET_COMMUNITIES);
export const apiVerifyCommunity = (id, data = {}) => patch(url.VERIFY_COMMUNITY(id), data);

// Billing & Plans
export const apiGetSaasPlans = () => get(url.GET_SAAS_PLANS);
export const apiUpdateSaasPlan = (id, data) => patch(url.UPDATE_SAAS_PLAN(id), data);
export const apiGetInvoices = (status = 'all') =>
  get(url.GET_INVOICES, { params: { status: String(status).toLowerCase() } });
export const apiUpdateInvoiceStatus = (id, status) =>
  patch(url.UPDATE_INVOICE_STATUS(id), { status });

// Settings & Audit Logs
export const apiGetFeatureFlags = () => get(url.GET_FEATURE_FLAGS);
export const apiUpdateFeatureFlag = (key, enabled) =>
  patch(url.TOGGLE_FEATURE_FLAG, { key, enabled });
export const apiGetAuditLogs = () => get(url.GET_AUDIT_LOGS);

// Content & Legal CMS
export const apiGetPolicies = () => get(url.CONTENT_POLICIES);
export const apiCreatePolicy = (data) => post(url.CONTENT_POLICIES, data);
export const apiGetPolicyBySlug = (slug) => get(url.CONTENT_POLICY_BY_SLUG(slug));
export const apiUpdatePolicy = (slug, data) => patch(url.CONTENT_POLICY_BY_SLUG(slug), data);
export const apiDeletePolicy = (slug) => del(url.CONTENT_POLICY_BY_SLUG(slug));

export const apiGetFaqs = () => get(url.CONTENT_FAQS);
export const apiCreateFaq = (data) => post(url.CONTENT_FAQS, data);
export const apiUpdateFaq = (id, data) => patch(url.CONTENT_FAQ_BY_ID(id), data);
export const apiDeleteFaq = (id) => del(url.CONTENT_FAQ_BY_ID(id));

export const apiGetHelpTopics = () => get(url.CONTENT_HELP_TOPICS);
export const apiCreateHelpTopic = (data) => post(url.CONTENT_HELP_TOPICS, data);
export const apiUpdateHelpTopic = (id, data) => patch(url.CONTENT_HELP_TOPIC_BY_ID(id), data);
export const apiDeleteHelpTopic = (id) => del(url.CONTENT_HELP_TOPIC_BY_ID(id));

export const apiGetAboutContent = () => get(url.CONTENT_ABOUT);
export const apiUpdateAboutContent = (data) => patch(url.CONTENT_ABOUT, data);

export const apiGetAppConfig = () => get(url.CONTENT_APP_CONFIG);
export const apiUpdateAppConfig = (data) => patch(url.CONTENT_APP_CONFIG, data);

export const apiGetBanners = () => get(url.CONTENT_BANNERS);
export const apiCreateBanner = (data) => post(url.CONTENT_BANNERS, data);
export const apiUpdateBanner = (id, data) => patch(url.CONTENT_BANNER_BY_ID(id), data);
export const apiDeleteBanner = (id) => del(url.CONTENT_BANNER_BY_ID(id));

// Support & Account Requests
export const apiGetSupportTickets = (params = {}) => get(url.SUPPORT_TICKETS, { params });
export const apiUpdateSupportTicket = (id, data) => patch(url.SUPPORT_TICKET_BY_ID(id), data);
export const apiGetAccountDeletions = (params = {}) => get(url.ACCOUNT_DELETIONS, { params });
export const apiUpdateAccountDeletion = (id, data) =>
  patch(url.ACCOUNT_DELETION_BY_ID(id), data);
export const apiGetAccountExports = (params = {}) => get(url.ACCOUNT_EXPORTS, { params });
export const apiUpdateAccountExport = (id, data) => patch(url.ACCOUNT_EXPORT_BY_ID(id), data);
