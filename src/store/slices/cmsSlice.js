import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  apiGetPolicies,
  apiCreatePolicy,
  apiGetPolicyBySlug,
  apiUpdatePolicy,
  apiDeletePolicy,
  apiGetFaqs,
  apiCreateFaq,
  apiUpdateFaq,
  apiDeleteFaq,
  apiGetHelpTopics,
  apiCreateHelpTopic,
  apiUpdateHelpTopic,
  apiDeleteHelpTopic,
  apiGetAboutContent,
  apiUpdateAboutContent,
  apiGetAppConfig,
  apiUpdateAppConfig,
  apiGetBanners,
  apiCreateBanner,
  apiUpdateBanner,
  apiDeleteBanner,
  apiGetSupportTickets,
  apiUpdateSupportTicket,
  apiGetAccountDeletions,
  apiUpdateAccountDeletion,
  apiGetAccountExports,
  apiUpdateAccountExport,
} from '../../helpers/fakebackend_helper';
import { extractItem, extractList, getErrorMessage } from '../../helpers/normalize';

export const fetchPolicies = createAsyncThunk('cms/fetchPolicies', async (_, { rejectWithValue }) => {
  try {
    const res = await apiGetPolicies();
    return extractList(res, ['policies', 'documents', 'items']);
  } catch (err) {
    return rejectWithValue(getErrorMessage(err, 'Failed to load policies'));
  }
});

export const fetchPolicyBySlug = createAsyncThunk(
  'cms/fetchPolicyBySlug',
  async (slug, { rejectWithValue }) => {
    try {
      const res = await apiGetPolicyBySlug(slug);
      return extractItem(res, ['policy', 'document']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load policy'));
    }
  }
);

export const createPolicyAsync = createAsyncThunk(
  'cms/createPolicy',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await apiCreatePolicy(payload);
      return extractItem(res, ['policy', 'document']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to create policy'));
    }
  }
);

export const updatePolicyAsync = createAsyncThunk(
  'cms/updatePolicy',
  async ({ slug, data }, { rejectWithValue }) => {
    try {
      const res = await apiUpdatePolicy(slug, data);
      return extractItem(res, ['policy', 'document']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update policy'));
    }
  }
);

export const deletePolicyAsync = createAsyncThunk(
  'cms/deletePolicy',
  async (slug, { rejectWithValue }) => {
    try {
      await apiDeletePolicy(slug);
      return slug;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to delete policy'));
    }
  }
);

export const fetchFaqs = createAsyncThunk('cms/fetchFaqs', async (_, { rejectWithValue }) => {
  try {
    const res = await apiGetFaqs();
    return extractList(res, ['faqs', 'items']);
  } catch (err) {
    return rejectWithValue(getErrorMessage(err, 'Failed to load FAQs'));
  }
});

export const createFaqAsync = createAsyncThunk('cms/createFaq', async (payload, { rejectWithValue }) => {
  try {
    const res = await apiCreateFaq(payload);
    return extractItem(res, ['faq']);
  } catch (err) {
    return rejectWithValue(getErrorMessage(err, 'Failed to create FAQ'));
  }
});

export const updateFaqAsync = createAsyncThunk(
  'cms/updateFaq',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateFaq(id, data);
      return extractItem(res, ['faq']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update FAQ'));
    }
  }
);

export const deleteFaqAsync = createAsyncThunk('cms/deleteFaq', async (id, { rejectWithValue }) => {
  try {
    await apiDeleteFaq(id);
    return id;
  } catch (err) {
    return rejectWithValue(getErrorMessage(err, 'Failed to delete FAQ'));
  }
});

export const fetchHelpTopics = createAsyncThunk(
  'cms/fetchHelpTopics',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetHelpTopics();
      return extractList(res, ['topics', 'helpTopics', 'items']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load help topics'));
    }
  }
);

export const createHelpTopicAsync = createAsyncThunk(
  'cms/createHelpTopic',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await apiCreateHelpTopic(payload);
      return extractItem(res, ['topic', 'helpTopic']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to create help topic'));
    }
  }
);

export const updateHelpTopicAsync = createAsyncThunk(
  'cms/updateHelpTopic',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateHelpTopic(id, data);
      return extractItem(res, ['topic', 'helpTopic']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update help topic'));
    }
  }
);

export const deleteHelpTopicAsync = createAsyncThunk(
  'cms/deleteHelpTopic',
  async (id, { rejectWithValue }) => {
    try {
      await apiDeleteHelpTopic(id);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to delete help topic'));
    }
  }
);

export const fetchAboutContent = createAsyncThunk(
  'cms/fetchAboutContent',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetAboutContent();
      return extractItem(res, ['about', 'content']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load About INFLIQ'));
    }
  }
);

export const updateAboutContentAsync = createAsyncThunk(
  'cms/updateAboutContent',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await apiUpdateAboutContent(payload);
      return extractItem(res, ['about', 'content']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update About INFLIQ'));
    }
  }
);

export const fetchAppConfig = createAsyncThunk(
  'cms/fetchAppConfig',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetAppConfig();
      return extractItem(res, ['config', 'appConfig']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load app config'));
    }
  }
);

export const updateAppConfigAsync = createAsyncThunk(
  'cms/updateAppConfig',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await apiUpdateAppConfig(payload);
      return extractItem(res, ['config', 'appConfig']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update app config'));
    }
  }
);

export const fetchBanners = createAsyncThunk('cms/fetchBanners', async (_, { rejectWithValue }) => {
  try {
    const res = await apiGetBanners();
    return extractList(res, ['banners', 'items']);
  } catch (err) {
    return rejectWithValue(getErrorMessage(err, 'Failed to load banners'));
  }
});

export const createBannerAsync = createAsyncThunk(
  'cms/createBanner',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await apiCreateBanner(payload);
      return extractItem(res, ['banner']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to create banner'));
    }
  }
);

export const updateBannerAsync = createAsyncThunk(
  'cms/updateBanner',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateBanner(id, data);
      return extractItem(res, ['banner']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update banner'));
    }
  }
);

export const deleteBannerAsync = createAsyncThunk(
  'cms/deleteBanner',
  async (id, { rejectWithValue }) => {
    try {
      await apiDeleteBanner(id);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to delete banner'));
    }
  }
);

export const fetchSupportTickets = createAsyncThunk(
  'cms/fetchSupportTickets',
  async (status = 'all', { rejectWithValue }) => {
    try {
      const res = await apiGetSupportTickets({ status });
      return extractList(res, ['tickets', 'items']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load support tickets'));
    }
  }
);

export const updateSupportTicketAsync = createAsyncThunk(
  'cms/updateSupportTicket',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateSupportTicket(id, data);
      const updated = extractItem(res, ['ticket']);
      return updated?.id || updated?._id ? updated : { id, ...data };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update support ticket'));
    }
  }
);

export const fetchAccountDeletions = createAsyncThunk(
  'cms/fetchAccountDeletions',
  async (status = 'all', { rejectWithValue }) => {
    try {
      const res = await apiGetAccountDeletions({ status });
      return extractList(res, ['deletions', 'requests', 'items']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load deletion requests'));
    }
  }
);

export const updateAccountDeletionAsync = createAsyncThunk(
  'cms/updateAccountDeletion',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateAccountDeletion(id, data);
      const updated = extractItem(res, ['deletion', 'request']);
      if (updated?.id || updated?._id) return updated;
      return { id, status: data.action === 'execute' ? 'completed' : 'cancelled' };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update deletion request'));
    }
  }
);

export const fetchAccountExports = createAsyncThunk(
  'cms/fetchAccountExports',
  async (status = 'all', { rejectWithValue }) => {
    try {
      const res = await apiGetAccountExports({ status });
      return extractList(res, ['exports', 'requests', 'items']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load data export requests'));
    }
  }
);

export const updateAccountExportAsync = createAsyncThunk(
  'cms/updateAccountExport',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateAccountExport(id, data);
      const updated = extractItem(res, ['export', 'request']);
      return updated?.id || updated?._id ? updated : { id, ...data };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update export request'));
    }
  }
);

const initialState = {
  policies: [],
  activePolicy: null,
  faqs: [],
  helpTopics: [],
  about: null,
  appConfig: null,
  banners: [],
  tickets: [],
  deletions: [],
  exportsList: [],
  loading: false,
  error: null,
};

const cmsSlice = createSlice({
  name: 'cms',
  initialState,
  reducers: {
    clearCmsError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPolicies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPolicies.fulfilled, (state, action) => {
        state.loading = false;
        state.policies = action.payload;
      })
      .addCase(fetchPolicies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchPolicyBySlug.fulfilled, (state, action) => {
        state.activePolicy = action.payload;
      })
      .addCase(createPolicyAsync.fulfilled, (state, action) => {
        state.policies.unshift(action.payload);
      })
      .addCase(updatePolicyAsync.fulfilled, (state, action) => {
        const slug = action.payload?.slug;
        const idx = state.policies.findIndex((p) => p.slug === slug || (p.id && p.id === action.payload?.id));
        if (idx !== -1) state.policies[idx] = { ...state.policies[idx], ...action.payload };
      })
      .addCase(deletePolicyAsync.fulfilled, (state, action) => {
        state.policies = state.policies.filter((p) => p.slug !== action.payload);
      })
      .addCase(fetchFaqs.fulfilled, (state, action) => {
        state.faqs = action.payload;
      })
      .addCase(createFaqAsync.fulfilled, (state, action) => {
        state.faqs.unshift(action.payload);
      })
      .addCase(updateFaqAsync.fulfilled, (state, action) => {
        const id = action.payload?.id || action.payload?._id;
        const idx = state.faqs.findIndex((f) => (f.id || f._id) === id);
        if (idx !== -1) state.faqs[idx] = { ...state.faqs[idx], ...action.payload };
      })
      .addCase(deleteFaqAsync.fulfilled, (state, action) => {
        state.faqs = state.faqs.filter((f) => (f.id || f._id) !== action.payload);
      })
      .addCase(fetchHelpTopics.fulfilled, (state, action) => {
        state.helpTopics = action.payload;
      })
      .addCase(createHelpTopicAsync.fulfilled, (state, action) => {
        state.helpTopics.unshift(action.payload);
      })
      .addCase(updateHelpTopicAsync.fulfilled, (state, action) => {
        const id = action.payload?.id || action.payload?._id || action.payload?.slug;
        const idx = state.helpTopics.findIndex((t) => (t.id || t._id || t.slug) === id);
        if (idx !== -1) state.helpTopics[idx] = { ...state.helpTopics[idx], ...action.payload };
      })
      .addCase(deleteHelpTopicAsync.fulfilled, (state, action) => {
        state.helpTopics = state.helpTopics.filter(
          (t) => (t.id || t._id || t.slug) !== action.payload
        );
      })
      .addCase(fetchAboutContent.fulfilled, (state, action) => {
        state.about = action.payload;
      })
      .addCase(updateAboutContentAsync.fulfilled, (state, action) => {
        state.about = { ...state.about, ...action.payload };
      })
      .addCase(fetchAppConfig.fulfilled, (state, action) => {
        state.appConfig = action.payload;
      })
      .addCase(updateAppConfigAsync.fulfilled, (state, action) => {
        state.appConfig = { ...state.appConfig, ...action.payload };
      })
      .addCase(fetchBanners.fulfilled, (state, action) => {
        state.banners = action.payload;
      })
      .addCase(createBannerAsync.fulfilled, (state, action) => {
        state.banners.unshift(action.payload);
      })
      .addCase(updateBannerAsync.fulfilled, (state, action) => {
        const id = action.payload?.id || action.payload?._id;
        const idx = state.banners.findIndex((b) => (b.id || b._id) === id);
        if (idx !== -1) state.banners[idx] = { ...state.banners[idx], ...action.payload };
      })
      .addCase(deleteBannerAsync.fulfilled, (state, action) => {
        state.banners = state.banners.filter((b) => (b.id || b._id) !== action.payload);
      })
      .addCase(fetchSupportTickets.fulfilled, (state, action) => {
        state.tickets = action.payload;
      })
      .addCase(updateSupportTicketAsync.fulfilled, (state, action) => {
        const id = action.payload?.id || action.payload?._id;
        const idx = state.tickets.findIndex((t) => (t.id || t._id) === id);
        if (idx !== -1) state.tickets[idx] = { ...state.tickets[idx], ...action.payload };
      })
      .addCase(fetchAccountDeletions.fulfilled, (state, action) => {
        state.deletions = action.payload;
      })
      .addCase(updateAccountDeletionAsync.fulfilled, (state, action) => {
        const id = action.payload?.id || action.payload?._id;
        const idx = state.deletions.findIndex((d) => (d.id || d._id) === id);
        if (idx !== -1) state.deletions[idx] = { ...state.deletions[idx], ...action.payload };
      })
      .addCase(fetchAccountExports.fulfilled, (state, action) => {
        state.exportsList = action.payload;
      })
      .addCase(updateAccountExportAsync.fulfilled, (state, action) => {
        const id = action.payload?.id || action.payload?._id;
        const idx = state.exportsList.findIndex((e) => (e.id || e._id) === id);
        if (idx !== -1) state.exportsList[idx] = { ...state.exportsList[idx], ...action.payload };
      })
      // Show every failed CMS / support request, not only the policies list
      .addMatcher(
        (action) => action.type.startsWith('cms/') && action.type.endsWith('/rejected'),
        (state, action) => {
          state.error = action.payload || 'Request failed';
        }
      );
  },
});

export const { clearCmsError } = cmsSlice.actions;
export default cmsSlice.reducer;
