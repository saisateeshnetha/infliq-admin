import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  apiGetDashboard,
  apiGetSaasPlans,
  apiUpdateSaasPlan,
  apiGetInvoices,
  apiUpdateInvoiceStatus,
  apiGetFeatureFlags,
  apiUpdateFeatureFlag,
  apiGetAuditLogs,
} from '../../helpers/fakebackend_helper';
import { extractItem, extractList, getErrorMessage } from '../../helpers/normalize';

function normalizePlan(p = {}) {
  return {
    ...p,
    id: p.id || p._id,
    name: p.name || 'Plan',
    price: p.price ?? '$0',
    period: p.period || '/month',
    subscribers: p.subscribers ?? 0,
    mrr: p.mrr ?? '$0',
    features: Array.isArray(p.features) ? p.features : [],
    highlight: Boolean(p.highlight || p.popular),
  };
}

function normalizeInvoice(inv = {}) {
  const statusRaw = String(inv.status || 'Paid');
  return {
    ...inv,
    id: inv.id || inv._id,
    customer: inv.customer || inv.tenant || inv.userName || 'Creator',
    plan: inv.plan || inv.planName || 'Plan',
    date: inv.date || (inv.createdAt ? String(inv.createdAt).slice(0, 10) : ''),
    amount: inv.amount ?? '$0.00',
    status: statusRaw.charAt(0).toUpperCase() + statusRaw.slice(1),
    method: inv.method || '',
  };
}

function normalizeFlag(f = {}) {
  return {
    ...f,
    id: f.key || f.id || f._id,
    key: f.key || f.id,
    name: f.name || f.label || f.key || 'Feature Flag',
    description: f.description || '',
    enabled: Boolean(f.enabled),
  };
}

export const fetchDashboard = createAsyncThunk(
  'saas/fetchDashboard',
  async (period = 'year', { rejectWithValue }) => {
    try {
      const res = await apiGetDashboard(period);
      return res?.data && typeof res.data === 'object' && !Array.isArray(res.data) ? res.data : res;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load dashboard'));
    }
  }
);

export const fetchSaasPlans = createAsyncThunk(
  'saas/fetchSaasPlans',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetSaasPlans();
      return {
        plans: extractList(res, ['plans', 'tiers', 'items']).map(normalizePlan),
        summary: res?.summary || res?.data?.summary || null,
      };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load subscription plans'));
    }
  }
);

export const updateSaasPlanAsync = createAsyncThunk(
  'saas/updateSaasPlan',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateSaasPlan(id, data);
      const updated = extractItem(res, ['plan', 'tier']);
      return updated?.id || updated?._id ? normalizePlan(updated) : { id, ...data };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update plan'));
    }
  }
);

export const fetchInvoices = createAsyncThunk(
  'saas/fetchInvoices',
  async (status = 'all', { rejectWithValue }) => {
    try {
      const res = await apiGetInvoices(status);
      return extractList(res, ['invoices', 'payouts', 'items']).map(normalizeInvoice);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load invoices'));
    }
  }
);

export const updateInvoiceStatusAsync = createAsyncThunk(
  'saas/updateInvoiceStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateInvoiceStatus(id, String(status).toLowerCase());
      const updated = extractItem(res, ['invoice']);
      return updated?.id || updated?._id ? normalizeInvoice(updated) : { id, status };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update invoice'));
    }
  }
);

export const fetchFeatureFlags = createAsyncThunk(
  'saas/fetchFeatureFlags',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetFeatureFlags();
      return extractList(res, ['flags', 'featureFlags', 'items']).map(normalizeFlag);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load feature flags'));
    }
  }
);

export const toggleFeatureFlagAsync = createAsyncThunk(
  'saas/toggleFeatureFlag',
  async ({ key, enabled }, { rejectWithValue }) => {
    try {
      const res = await apiUpdateFeatureFlag(key, enabled);
      const updated = extractItem(res, ['flag']);
      return updated?.key || updated?.id ? normalizeFlag(updated) : { key, id: key, enabled };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to toggle feature flag'));
    }
  }
);

export const fetchAuditLogs = createAsyncThunk(
  'saas/fetchAuditLogs',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetAuditLogs();
      return extractList(res, ['logs', 'auditLogs', 'items']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load audit logs'));
    }
  }
);

const initialState = {
  dashboard: null,
  plans: [],
  plansSummary: null,
  invoices: [],
  featureFlags: [],
  auditLogs: [],
  loading: false,
  error: null,
};

const saasSlice = createSlice({
  name: 'saas',
  initialState,
  reducers: {
    clearSaasError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboard = action.payload;
      })
      .addCase(fetchDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchSaasPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSaasPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.plans = action.payload.plans;
        state.plansSummary = action.payload.summary;
      })
      .addCase(fetchSaasPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateSaasPlanAsync.fulfilled, (state, action) => {
        const idx = state.plans.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) {
          state.plans[idx] = { ...state.plans[idx], ...action.payload };
        }
      })
      .addCase(fetchInvoices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.loading = false;
        state.invoices = action.payload;
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateInvoiceStatusAsync.fulfilled, (state, action) => {
        const idx = state.invoices.findIndex((i) => i.id === action.payload.id);
        if (idx !== -1) {
          state.invoices[idx] = { ...state.invoices[idx], ...action.payload };
        }
      })
      .addCase(fetchFeatureFlags.fulfilled, (state, action) => {
        state.featureFlags = action.payload;
      })
      .addCase(toggleFeatureFlagAsync.fulfilled, (state, action) => {
        const flag = state.featureFlags.find(
          (f) => f.key === action.payload.key || f.id === action.payload.id
        );
        if (flag) {
          flag.enabled = action.payload.enabled;
        }
      })
      .addCase(fetchAuditLogs.fulfilled, (state, action) => {
        state.auditLogs = action.payload;
      });
  },
});

export const { clearSaasError } = saasSlice.actions;
export default saasSlice.reducer;
