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
import {
  extractItem,
  extractList,
  formatMoney,
  getErrorMessage,
  titleCase,
} from '../../helpers/normalize';

function normalizePlan(p = {}) {
  return {
    ...p,
    id: p.id || p._id,
    name: p.name || 'Plan',
    priceMonthly: p.price_monthly ?? p.priceMonthly ?? 0,
    period: '/month',
    subscribers: p.subscribers_count ?? p.subscribersCount ?? 0,
    features: Array.isArray(p.features) ? p.features : [],
    highlight: Boolean(p.is_popular ?? p.isPopular),
  };
}

export function normalizeInvoice(inv = {}) {
  const cents = inv.amount_cents ?? inv.amountCents;
  return {
    ...inv,
    id: inv.id || inv._id,
    code: inv.invoice_code || inv.invoiceCode || inv.id,
    customer: inv.customer_name || inv.customerName || inv.customer || '—',
    plan: inv.plan_name || inv.planName || inv.plan || '—',
    date: String(inv.issued_at || inv.issuedAt || inv.date || '').slice(0, 10),
    amount: formatMoney(cents == null ? inv.amount : Number(cents) / 100),
    status: titleCase(inv.status || 'unknown'),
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
      await apiUpdateSaasPlan(id, data);
      return { id, name: data.name, priceMonthly: data.priceMonthly, highlight: data.isPopular };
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
      await apiUpdateInvoiceStatus(id, String(status).toLowerCase());
      return { id, status: titleCase(status) };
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
      })
      .addMatcher(
        (action) => action.type.startsWith('saas/') && action.type.endsWith('/rejected'),
        (state, action) => {
          state.error = action.payload || 'Request failed';
        }
      );
  },
});

export const { clearSaasError } = saasSlice.actions;
export default saasSlice.reducer;
