import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  apiGetPosts,
  apiModeratePost,
  apiRemovePost,
  apiGetReports,
  apiResolveReport,
  apiGetVideos,
  apiUpdateVideo,
  apiGetLiveStreams,
  apiEndLiveStream,
  apiGetEvents,
  apiUpdateEventStatus,
  apiGetHashtags,
  apiPinHashtag,
  apiGetCommunities,
  apiVerifyCommunity,
} from '../../helpers/fakebackend_helper';
import { extractItem, extractList, getErrorMessage } from '../../helpers/normalize';

function normalizePost(p = {}) {
  const statusRaw = String(p.status || 'Published');
  return {
    ...p,
    id: p.id || p._id,
    title: p.title || p.caption || p.content || 'Untitled post',
    author: p.author?.name || p.author || p.username || 'Creator',
    module: p.module || p.type || 'Feed',
    layout: p.layout || 'standard',
    likes: p.likes ?? p.likesCount ?? 0,
    comments: p.comments ?? p.commentsCount ?? 0,
    reports: p.reports ?? p.reportsCount ?? 0,
    status: statusRaw.charAt(0).toUpperCase() + statusRaw.slice(1),
    createdAt: p.createdAt ? String(p.createdAt).slice(0, 16).replace('T', ' ') : '',
  };
}

function normalizeVideo(v = {}) {
  const statusRaw = String(v.reviewStatus || v.status || 'Pending Review');
  return {
    ...v,
    id: v.id || v._id,
    title: v.title || 'Untitled video',
    creator: v.creator?.name || v.creator || v.author || 'Creator',
    type: v.type || 'Shorts',
    duration: v.duration || '0:00',
    views: v.views ?? v.viewsCount ?? 0,
    category: v.category || 'General',
    featured: Boolean(v.isFeatured ?? v.featured),
    status: statusRaw.charAt(0).toUpperCase() + statusRaw.slice(1),
  };
}

function normalizeStream(s = {}) {
  const statusRaw = String(s.status || 'Live');
  return {
    ...s,
    id: s.id || s._id,
    title: s.title || s.roomName || 'Live Stream',
    host: s.host?.name || s.host || s.creator || 'Host',
    viewers: s.viewers ?? s.viewerCount ?? 0,
    bitrate: s.bitrate || '—',
    region: s.region || 'global',
    status: statusRaw.charAt(0).toUpperCase() + statusRaw.slice(1),
  };
}

function normalizeEvent(e = {}) {
  const statusRaw = String(e.status || 'Published');
  return {
    ...e,
    id: e.id || e._id,
    title: e.title || e.name || 'Event',
    city: e.city || e.location || '',
    date: e.date ? String(e.date).slice(0, 10) : '',
    price: e.price ?? 'Free',
    attendees: e.attendees ?? e.attendeesCount ?? 0,
    status: statusRaw.charAt(0).toUpperCase() + statusRaw.slice(1),
  };
}

function normalizeHashtag(h = {}, idx = 0) {
  const rawTag = h.tag || h.name || '';
  return {
    ...h,
    rank: h.rank ?? idx + 1,
    tag: rawTag.startsWith('#') ? rawTag : `#${rawTag}`,
    views: h.views ?? h.count ?? 0,
    growth: h.growth || '+0%',
    pinned: Boolean(h.pinnedToExplore ?? h.pinned),
  };
}

function normalizeCommunity(c = {}) {
  return {
    ...c,
    id: c.id || c._id,
    name: c.name || 'Community',
    category: c.category || 'General',
    country: c.country || 'Global',
    members: c.members ?? c.membersCount ?? 0,
    postsToday: c.postsToday ?? 0,
    verified: Boolean(c.verified ?? c.isVerified),
    status: c.status || 'Active',
  };
}

export const fetchPosts = createAsyncThunk(
  'content/fetchPosts',
  async (status = 'all', { rejectWithValue }) => {
    try {
      const res = await apiGetPosts(status);
      return extractList(res, ['posts', 'items']).map(normalizePost);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load posts'));
    }
  }
);

export const moderatePostAsync = createAsyncThunk(
  'content/moderatePost',
  async ({ id, action }, { rejectWithValue }) => {
    try {
      const res = await apiModeratePost(id, action);
      const updated = extractItem(res, ['post']);
      if (updated?.id || updated?._id) return normalizePost(updated);
      const statusMap = { approve: 'Published', flag: 'Flagged', remove: 'Removed' };
      return { id, status: statusMap[action] || 'Published' };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to moderate post'));
    }
  }
);

export const removePostAsync = createAsyncThunk(
  'content/removePost',
  async (id, { rejectWithValue }) => {
    try {
      await apiRemovePost(id);
      return { id, status: 'Removed' };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to remove post'));
    }
  }
);

export const fetchReports = createAsyncThunk(
  'content/fetchReports',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetReports();
      return extractList(res, ['reports', 'items']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load reports'));
    }
  }
);

export const resolveReportAsync = createAsyncThunk(
  'content/resolveReport',
  async ({ id, action, status }, { rejectWithValue }) => {
    try {
      await apiResolveReport(id, { action, status });
      return { id, status: status || action || 'resolved' };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to resolve report'));
    }
  }
);

export const fetchVideos = createAsyncThunk(
  'content/fetchVideos',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetVideos();
      return extractList(res, ['videos', 'items']).map(normalizeVideo);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load videos'));
    }
  }
);

export const updateVideoAsync = createAsyncThunk(
  'content/updateVideo',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateVideo(id, data);
      const updated = extractItem(res, ['video']);
      return updated?.id || updated?._id
        ? normalizeVideo(updated)
        : {
            id,
            ...(data.reviewStatus ? { status: data.reviewStatus } : {}),
            ...(typeof data.isFeatured === 'boolean' ? { featured: data.isFeatured } : {}),
          };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update video'));
    }
  }
);

export const fetchLiveStreams = createAsyncThunk(
  'content/fetchLiveStreams',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetLiveStreams();
      return extractList(res, ['streams', 'liveStreams', 'items']).map(normalizeStream);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load live streams'));
    }
  }
);

export const endLiveStreamAsync = createAsyncThunk(
  'content/endLiveStream',
  async (id, { rejectWithValue }) => {
    try {
      await apiEndLiveStream(id);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to terminate stream'));
    }
  }
);

export const fetchEvents = createAsyncThunk(
  'content/fetchEvents',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetEvents();
      return extractList(res, ['events', 'items']).map(normalizeEvent);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load events'));
    }
  }
);

export const toggleEventStatusAsync = createAsyncThunk(
  'content/toggleEventStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateEventStatus(id, { status });
      const updated = extractItem(res, ['event']);
      return updated?.id || updated?._id ? normalizeEvent(updated) : { id, status };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update event status'));
    }
  }
);

export const fetchHashtags = createAsyncThunk(
  'content/fetchHashtags',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetHashtags();
      return extractList(res, ['hashtags', 'items']).map(normalizeHashtag);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load hashtags'));
    }
  }
);

export const toggleHashtagPinAsync = createAsyncThunk(
  'content/toggleHashtagPin',
  async ({ tag, pinnedToExplore }, { rejectWithValue }) => {
    try {
      const res = await apiPinHashtag(tag, { pinnedToExplore });
      const updated = extractItem(res, ['hashtag']);
      return updated?.tag
        ? normalizeHashtag(updated)
        : { tag, pinned: pinnedToExplore };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update hashtag'));
    }
  }
);

export const fetchCommunities = createAsyncThunk(
  'content/fetchCommunities',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetCommunities();
      return extractList(res, ['communities', 'items']).map(normalizeCommunity);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load communities'));
    }
  }
);

export const toggleCommunityVerifiedAsync = createAsyncThunk(
  'content/toggleCommunityVerified',
  async ({ id, verified }, { rejectWithValue }) => {
    try {
      const res = await apiVerifyCommunity(id, { verified });
      const updated = extractItem(res, ['community']);
      return updated?.id || updated?._id ? normalizeCommunity(updated) : { id, verified };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update community'));
    }
  }
);

const initialState = {
  posts: [],
  reports: [],
  videos: [],
  liveStreams: [],
  communities: [],
  events: [],
  hashtags: [],
  loading: false,
  error: null,
};

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    clearContentError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(moderatePostAsync.fulfilled, (state, action) => {
        const idx = state.posts.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) {
          state.posts[idx] = { ...state.posts[idx], ...action.payload };
        }
      })
      .addCase(removePostAsync.fulfilled, (state, action) => {
        const idx = state.posts.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) {
          state.posts[idx] = { ...state.posts[idx], ...action.payload };
        }
      })
      .addCase(fetchReports.fulfilled, (state, action) => {
        state.reports = action.payload;
      })
      .addCase(resolveReportAsync.fulfilled, (state, action) => {
        state.reports = state.reports.filter((r) => (r.id || r._id) !== action.payload.id);
      })
      .addCase(fetchVideos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVideos.fulfilled, (state, action) => {
        state.loading = false;
        state.videos = action.payload;
      })
      .addCase(fetchVideos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateVideoAsync.fulfilled, (state, action) => {
        const idx = state.videos.findIndex((v) => v.id === action.payload.id);
        if (idx !== -1) {
          state.videos[idx] = { ...state.videos[idx], ...action.payload };
        }
      })
      .addCase(fetchLiveStreams.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLiveStreams.fulfilled, (state, action) => {
        state.loading = false;
        state.liveStreams = action.payload;
      })
      .addCase(fetchLiveStreams.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(endLiveStreamAsync.fulfilled, (state, action) => {
        const stream = state.liveStreams.find((s) => s.id === action.payload);
        if (stream) {
          stream.status = 'Ended';
          stream.viewers = 0;
          stream.bitrate = '—';
        }
      })
      .addCase(fetchEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.events = action.payload;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(toggleEventStatusAsync.fulfilled, (state, action) => {
        const idx = state.events.findIndex((e) => e.id === action.payload.id);
        if (idx !== -1) {
          state.events[idx] = { ...state.events[idx], ...action.payload };
        }
      })
      .addCase(fetchHashtags.fulfilled, (state, action) => {
        state.hashtags = action.payload;
      })
      .addCase(toggleHashtagPinAsync.fulfilled, (state, action) => {
        const targetTag = String(action.payload.tag || '').replace(/^#/, '').toLowerCase();
        const item = state.hashtags.find(
          (h) => String(h.tag).replace(/^#/, '').toLowerCase() === targetTag
        );
        if (item) {
          item.pinned = action.payload.pinned;
        }
      })
      .addCase(fetchCommunities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCommunities.fulfilled, (state, action) => {
        state.loading = false;
        state.communities = action.payload;
      })
      .addCase(fetchCommunities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(toggleCommunityVerifiedAsync.fulfilled, (state, action) => {
        const idx = state.communities.findIndex((c) => c.id === action.payload.id);
        if (idx !== -1) {
          state.communities[idx] = { ...state.communities[idx], ...action.payload };
        }
      });
  },
});

export const { clearContentError } = contentSlice.actions;
export default contentSlice.reducer;
