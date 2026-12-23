import { get, post, put, patch, del } from './api_helper';
import * as url from './url_helper';

// Auth APIs
export const postLogin = (data) => post(url.POST_LOGIN, data);
export const postRegister = (data) => post(url.POST_REGISTER, data);
export const postForgetPwd = (data) => post(url.POST_PASSWORD_FORGET, data);
export const postLogout = () => post(url.POST_LOGOUT, {});
export const putEditProfile = (data) => put(url.PUT_EDIT_PROFILE, data);

// Users APIs
export const apiGetUsers = () => get(url.GET_USERS);
export const apiCreateUser = (data) => post(url.ADD_NEW_USER, data);
export const apiUpdateUser = (id, data) => patch(`${url.UPDATE_USER}/${id}`, data);
export const apiDeleteUser = (id) => del(`${url.DELETE_USER}/${id}`);

// Content & Moderation APIs
export const apiGetPosts = () => get(url.GET_POSTS);
export const apiUpdatePost = (id, data) => patch(`${url.UPDATE_POST_STATUS}/${id}`, data);

export const apiGetVideos = () => get(url.GET_VIDEOS);
export const apiUpdateVideo = (id, data) => patch(`${url.UPDATE_VIDEO}/${id}`, data);

export const apiGetLiveStreams = () => get(url.GET_LIVE_STREAMS);
export const apiEndLiveStream = (id) =>
  patch(`${url.END_LIVE_STREAM}/${id}`, { status: 'Ended', viewers: 0, bitrate: '—' });

export const apiGetEvents = () => get(url.GET_EVENTS);
export const apiUpdateEvent = (id, data) => patch(`${url.TOGGLE_EVENT_STATUS}/${id}`, data);

export const apiGetCommunities = () => get(url.GET_COMMUNITIES);
export const apiUpdateCommunity = (id, data) => patch(`${url.TOGGLE_COMMUNITY_VERIFY}/${id}`, data);

export const apiGetHashtags = () => get(url.GET_HASHTAGS);
export const apiUpdateHashtag = (rank, data) => patch(`${url.TOGGLE_HASHTAG_PIN}/${rank}`, data);

// SaaS & Settings APIs
export const apiGetSaasPlans = () => get(url.GET_SAAS_PLANS);
export const apiGetInvoices = () => get(url.GET_INVOICES);
export const apiUpdateInvoice = (id, data) =>
  patch(`${url.UPDATE_INVOICE}/${encodeURIComponent(id)}`, data);

export const apiGetFeatureFlags = () => get(url.GET_FEATURE_FLAGS);
export const apiUpdateFeatureFlag = (id, data) => patch(`${url.TOGGLE_FEATURE_FLAG}/${id}`, data);
