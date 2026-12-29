// INFLIQ Admin API Endpoint Constants (https://16.112.220.169.sslip.io/docs/)

// System Health
export const SYSTEM_HEALTH = '/health';

// Admin Auth & Profile
export const ADMIN_BOOTSTRAP = '/api/admin/bootstrap';
export const POST_LOGIN = '/api/admin/login';
export const POST_REGISTER = '/api/admin/register';
export const POST_PASSWORD_FORGET = '/api/admin/recover-password';
export const POST_UNLOCK = '/api/admin/unlock';
export const GET_ADMIN_ME = '/api/admin/me';
export const PATCH_ADMIN_ME = '/api/admin/me';

// Workspaces, Search & Notifications
export const GET_WORKSPACES = '/api/admin/workspaces';
export const ADMIN_SEARCH = '/api/admin/search';
export const GET_NOTIFICATIONS = '/api/admin/notifications';
export const READ_ALL_NOTIFICATIONS = '/api/admin/notifications/read-all';

// Dashboard
export const GET_DASHBOARD = '/api/admin/dashboard';

// Users & Verification
export const GET_USERS = '/api/admin/users';
export const ADD_NEW_USER = '/api/admin/users';
export const DELETE_USER = '/api/admin/users';
export const USER_STATUS = (id) => `/api/admin/users/${encodeURIComponent(id)}/status`;
export const USER_VERIFICATION = (id) => `/api/admin/users/${encodeURIComponent(id)}/verification`;
export const GET_VERIFICATION_REQUESTS = '/api/admin/verification-requests';
export const REVIEW_VERIFICATION_REQUEST = (id) =>
  `/api/admin/verification-requests/${encodeURIComponent(id)}/review`;

// Moderation & Reports
export const GET_POSTS = '/api/admin/moderation/posts';
export const MODERATE_POST = (id) => `/api/admin/moderation/posts/${encodeURIComponent(id)}`;
export const REMOVE_POST = (id) => `/api/admin/posts/${encodeURIComponent(id)}/remove`;
export const GET_REPORTS = '/api/admin/reports';
export const RESOLVE_REPORT = (id) => `/api/admin/reports/${encodeURIComponent(id)}`;

// Videos & Live Streams
export const GET_VIDEOS = '/api/admin/videos';
export const UPDATE_VIDEO = (id) => `/api/admin/videos/${encodeURIComponent(id)}`;
export const GET_LIVE_STREAMS = '/api/admin/live-streams';
export const TERMINATE_LIVE_STREAM = (id) =>
  `/api/admin/live-streams/${encodeURIComponent(id)}/terminate`;

// Events, Hashtags & Communities
export const GET_EVENTS = '/api/admin/events';
export const UPDATE_EVENT_STATUS = (id) => `/api/admin/events/${encodeURIComponent(id)}/status`;
export const GET_HASHTAGS = '/api/admin/hashtags';
export const PIN_HASHTAG = (tag) =>
  `/api/admin/hashtags/${encodeURIComponent(String(tag).replace(/^#/, ''))}/pin`;
export const GET_COMMUNITIES = '/api/admin/communities';
export const VERIFY_COMMUNITY = (id) => `/api/admin/communities/${encodeURIComponent(id)}/verify`;

// Billing & Plans
export const GET_SAAS_PLANS = '/api/admin/billing/plans';
export const UPDATE_SAAS_PLAN = (id) => `/api/admin/billing/plans/${encodeURIComponent(id)}`;
export const GET_INVOICES = '/api/admin/billing/invoices';
export const UPDATE_INVOICE_STATUS = (id) =>
  `/api/admin/billing/invoices/${encodeURIComponent(id)}/status`;

// Settings & Audit Logs
export const GET_FEATURE_FLAGS = '/api/admin/settings/feature-flags';
export const TOGGLE_FEATURE_FLAG = '/api/admin/settings/feature-flags';
export const GET_AUDIT_LOGS = '/api/admin/audit-logs';

// Content & Legal CMS
export const CONTENT_POLICIES = '/api/admin/content/policies';
export const CONTENT_POLICY_BY_SLUG = (slug) =>
  `/api/admin/content/policies/${encodeURIComponent(slug)}`;
export const CONTENT_FAQS = '/api/admin/content/faqs';
export const CONTENT_FAQ_BY_ID = (id) => `/api/admin/content/faqs/${encodeURIComponent(id)}`;
export const CONTENT_HELP_TOPICS = '/api/admin/content/help-topics';
export const CONTENT_HELP_TOPIC_BY_ID = (id) =>
  `/api/admin/content/help-topics/${encodeURIComponent(id)}`;
export const CONTENT_ABOUT = '/api/admin/content/about';
export const CONTENT_APP_CONFIG = '/api/admin/content/app-config';
export const CONTENT_BANNERS = '/api/admin/content/banners';
export const CONTENT_BANNER_BY_ID = (id) =>
  `/api/admin/content/banners/${encodeURIComponent(id)}`;

// Support & Account Requests
export const SUPPORT_TICKETS = '/api/admin/support/tickets';
export const SUPPORT_TICKET_BY_ID = (id) =>
  `/api/admin/support/tickets/${encodeURIComponent(id)}`;
export const ACCOUNT_DELETIONS = '/api/admin/account-requests/deletions';
export const ACCOUNT_DELETION_BY_ID = (id) =>
  `/api/admin/account-requests/deletions/${encodeURIComponent(id)}`;
export const ACCOUNT_EXPORTS = '/api/admin/account-requests/exports';
export const ACCOUNT_EXPORT_BY_ID = (id) =>
  `/api/admin/account-requests/exports/${encodeURIComponent(id)}`;
