import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  apiGetUsers,
  apiCreateUser,
  apiUpdateUserStatus,
  apiToggleUserVerification,
  apiDeleteUser,
  apiGetVerificationRequests,
  apiReviewVerificationRequest,
} from '../../helpers/fakebackend_helper';
import { extractItem, extractList, getErrorMessage, titleCase } from '../../helpers/normalize';

const USER_PAGE_SIZE = 200; // API maximum
const MAX_USER_PAGES = 25;

function normalizeUser(u = {}) {
  return {
    ...u,
    id: u.id || u._id,
    name: u.name || u.fullName || u.username || 'Creator',
    handle: u.handle || (u.username ? `@${String(u.username).replace(/^@/, '')}` : ''),
    email: u.email || '',
    role: u.role || '',
    plan: u.plan || '',
    followers: u.followers ?? u.followersCount ?? u.followers_count ?? '—',
    engagement: u.engagement ?? '—',
    verified: Boolean(u.is_verified ?? u.isVerified ?? u.verified),
    status: titleCase(u.account_status || u.status || 'unknown'),
    region: u.region || u.location || '',
  };
}

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      // Read every page (the API serves at most 200 users at a time)
      const byId = new Map();
      for (let page = 0; page < MAX_USER_PAGES; page += 1) {
        const res = await apiGetUsers({ limit: USER_PAGE_SIZE, offset: page * USER_PAGE_SIZE });
        const list = extractList(res, ['users', 'creators']).map(normalizeUser);
        list.forEach((u) => byId.set(u.id, u));
        const total = Number(res?.total) || Infinity;
        if (list.length < USER_PAGE_SIZE || byId.size >= total) break;
      }
      return [...byId.values()];
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to fetch users'));
    }
  }
);

export const createUserAsync = createAsyncThunk(
  'users/createUser',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await apiCreateUser(payload);
      return normalizeUser(extractItem(res, ['user', 'creator']));
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to create user'));
    }
  }
);

export const updateUserStatusAsync = createAsyncThunk(
  'users/updateUserStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const normalized = String(status).toLowerCase();
      await apiUpdateUserStatus(id, normalized);
      return { id, status: titleCase(normalized) };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update user status'));
    }
  }
);

export const toggleUserVerificationAsync = createAsyncThunk(
  'users/toggleUserVerification',
  async ({ id, verified }, { rejectWithValue }) => {
    try {
      await apiToggleUserVerification(id, { isVerified: verified });
      return { id, verified };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update verification'));
    }
  }
);

export const deleteUserAsync = createAsyncThunk(
  'users/deleteUser',
  async (id, { rejectWithValue }) => {
    try {
      await apiDeleteUser(id);
      return id;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to delete user'));
    }
  }
);

export const fetchVerificationRequests = createAsyncThunk(
  'users/fetchVerificationRequests',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetVerificationRequests();
      return extractList(res, ['requests', 'verificationRequests']);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load verification requests'));
    }
  }
);

export const reviewVerificationRequestAsync = createAsyncThunk(
  'users/reviewVerificationRequest',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      await apiReviewVerificationRequest(id, { status });
      return { id, status };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to review verification request'));
    }
  }
);

const initialState = {
  items: [],
  verificationRequests: [],
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearUsersError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createUserAsync.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(updateUserStatusAsync.fulfilled, (state, action) => {
        const idx = state.items.findIndex((u) => u.id === action.payload.id);
        if (idx !== -1) {
          state.items[idx] = { ...state.items[idx], ...action.payload };
        }
      })
      .addCase(toggleUserVerificationAsync.fulfilled, (state, action) => {
        const idx = state.items.findIndex((u) => u.id === action.payload.id);
        if (idx !== -1) {
          state.items[idx] = { ...state.items[idx], ...action.payload };
        }
      })
      .addCase(deleteUserAsync.fulfilled, (state, action) => {
        state.items = state.items.filter((u) => u.id !== action.payload);
      })
      .addCase(fetchVerificationRequests.fulfilled, (state, action) => {
        state.verificationRequests = action.payload;
      })
      .addCase(reviewVerificationRequestAsync.fulfilled, (state, action) => {
        state.verificationRequests = state.verificationRequests.filter(
          (r) => (r.id || r._id) !== action.payload.id
        );
      })
      .addMatcher(
        (action) => action.type.startsWith('users/') && action.type.endsWith('/rejected'),
        (state, action) => {
          state.error = action.payload || 'Request failed';
        }
      );
  },
});

export const { clearUsersError } = usersSlice.actions;
export default usersSlice.reducer;
