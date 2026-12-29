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
import { extractItem, extractList, getErrorMessage } from '../../helpers/normalize';

function normalizeUser(u = {}) {
  const statusRaw = String(u.status || 'Active');
  const status = statusRaw.charAt(0).toUpperCase() + statusRaw.slice(1);
  return {
    ...u,
    id: u.id || u._id,
    name: u.name || u.fullName || u.username || 'Creator',
    handle: u.handle || (u.username ? `@${String(u.username).replace(/^@/, '')}` : ''),
    email: u.email || '',
    role: u.role || 'Creator',
    plan: u.plan || 'Starter',
    followers: u.followers ?? u.followersCount ?? 0,
    engagement: u.engagement ?? '0%',
    verified: Boolean(u.verified ?? u.isVerified),
    status,
    region: u.region || u.location || '',
  };
}

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (params = {}, { rejectWithValue }) => {
    try {
      const res = await apiGetUsers(params);
      return extractList(res, ['users', 'creators']).map(normalizeUser);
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
      const res = await apiUpdateUserStatus(id, normalized);
      const updated = extractItem(res, ['user', 'creator']);
      return updated?.id || updated?._id ? normalizeUser(updated) : { id, status };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to update user status'));
    }
  }
);

export const toggleUserVerificationAsync = createAsyncThunk(
  'users/toggleUserVerification',
  async ({ id, verified }, { rejectWithValue }) => {
    try {
      const res = await apiToggleUserVerification(id, { verified });
      const updated = extractItem(res, ['user', 'creator']);
      return updated?.id || updated?._id ? normalizeUser(updated) : { id, verified };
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
  async ({ id, action, status, reason }, { rejectWithValue }) => {
    try {
      await apiReviewVerificationRequest(id, { action, status, reason });
      return { id, action: action || status };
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
      .addCase(createUserAsync.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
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
      });
  },
});

export const { clearUsersError } = usersSlice.actions;
export default usersSlice.reducer;
