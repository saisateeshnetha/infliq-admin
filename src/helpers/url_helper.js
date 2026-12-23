// Skote-pattern API endpoint constants for INFLIQ SaaS Admin
export const POST_LOGIN = '/api/auth/login';
export const POST_REGISTER = '/api/auth/register';
export const POST_PASSWORD_FORGET = '/api/auth/forget-pwd';
export const POST_LOGOUT = '/api/auth/logout';
export const PUT_EDIT_PROFILE = '/api/auth/profile';

export const GET_USERS = '/api/users';
export const ADD_NEW_USER = '/api/users';
export const UPDATE_USER = '/api/users';
export const DELETE_USER = '/api/users';

export const GET_POSTS = '/api/moderation/posts';
export const UPDATE_POST_STATUS = '/api/moderation/posts';

export const GET_VIDEOS = '/api/videos';
export const UPDATE_VIDEO = '/api/videos';

export const GET_LIVE_STREAMS = '/api/live-streams';
export const END_LIVE_STREAM = '/api/live-streams';

export const GET_EVENTS = '/api/events';
export const TOGGLE_EVENT_STATUS = '/api/events';

export const GET_COMMUNITIES = '/api/communities';
export const TOGGLE_COMMUNITY_VERIFY = '/api/communities';

export const GET_HASHTAGS = '/api/hashtags';
export const TOGGLE_HASHTAG_PIN = '/api/hashtags';

export const GET_SAAS_PLANS = '/api/saas/plans';
export const GET_INVOICES = '/api/saas/invoices';
export const UPDATE_INVOICE = '/api/saas/invoices';

export const GET_FEATURE_FLAGS = '/api/settings/flags';
export const TOGGLE_FEATURE_FLAG = '/api/settings/flags';
