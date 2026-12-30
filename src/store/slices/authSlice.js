import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  postBootstrap,
  postLogin,
  postRegister,
  postForgetPwd,
  postUnlock,
  postLogout,
  apiGetAdminMe,
  putEditProfile,
} from '../../helpers/fakebackend_helper';
import { extractItem, getErrorMessage, getInitials } from '../../helpers/normalize';

const EMPTY_ADMIN = {
  id: '',
  name: '',
  email: '',
  role: '',
  avatar: 'AD',
  location: '',
  workspace: '',
  lastLogin: '',
};

function normalizeAdminUser(rawUser = {}) {
  const name = rawUser.name || rawUser.fullName || rawUser.email || 'Admin';
  return {
    ...EMPTY_ADMIN,
    ...rawUser,
    id: rawUser.id || rawUser._id || '',
    name,
    avatar: rawUser.avatar || getInitials(name),
    role: rawUser.role || 'Admin',
    location: rawUser.location || '',
    workspace: rawUser.workspace || '',
    lastLogin: rawUser.lastLogin || rawUser.lastLoginAt || '',
  };
}

function normalizeAuthPayload(res) {
  const payload = res?.data && typeof res.data === 'object' ? res.data : res || {};
  const accessToken = payload.accessToken || payload.token || res?.accessToken || res?.token || null;
  const rawUser = payload.admin || payload.user || res?.admin || res?.user || {};
  const user = normalizeAdminUser(rawUser);
  return { accessToken, user };
}

function readStoredAuth() {
  try {
    const raw = localStorage.getItem('authUser');
    if (raw) {
      const parsed = JSON.parse(raw);
      const token = parsed?.accessToken || parsed?.token;
      if (token) {
        return {
          isAuthenticated: true,
          adminUser: normalizeAdminUser(parsed.user || parsed.admin || {}),
          accessToken: token,
        };
      }
    }
  } catch {
    // ignore
  }
  return { isAuthenticated: false, adminUser: EMPTY_ADMIN, accessToken: null };
}

function persistAuth(accessToken, user) {
  localStorage.setItem('authUser', JSON.stringify({ accessToken, user }));
}

export const bootstrapAdmin = createAsyncThunk(
  'auth/bootstrapAdmin',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const res = await postBootstrap({ name, email, password });
      const auth = normalizeAuthPayload(res);
      if (auth.accessToken) {
        persistAuth(auth.accessToken, auth.user);
      }
      return auth;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Bootstrap failed'));
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await postLogin({ email, password });
      const auth = normalizeAuthPayload(res);
      if (!auth.accessToken) {
        return rejectWithValue('No access token returned from server');
      }
      persistAuth(auth.accessToken, auth.user);
      return auth;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Login failed'));
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const res = await postRegister({ name, email, password });
      const auth = normalizeAuthPayload(res);
      if (auth.accessToken) {
        persistAuth(auth.accessToken, auth.user);
      }
      return auth;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Registration failed'));
    }
  }
);

export const forgetPassword = createAsyncThunk(
  'auth/forgetPassword',
  async ({ email }, { rejectWithValue }) => {
    try {
      return await postForgetPwd({ email });
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Request failed'));
    }
  }
);

export const unlockSession = createAsyncThunk(
  'auth/unlockSession',
  async ({ password }, { rejectWithValue }) => {
    try {
      const res = await postUnlock({ password });
      return res;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Invalid password'));
    }
  }
);

export const fetchAdminProfile = createAsyncThunk(
  'auth/fetchAdminProfile',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetAdminMe();
      const user = normalizeAdminUser(extractItem(res, ['admin', 'user', 'profile']));
      const raw = localStorage.getItem('authUser');
      if (raw) {
        const parsed = JSON.parse(raw);
        persistAuth(parsed.accessToken || parsed.token, user);
      }
      return user;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load profile'));
    }
  }
);

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await putEditProfile(payload);
      const user = normalizeAdminUser(extractItem(res, ['admin', 'user', 'profile']));
      const raw = localStorage.getItem('authUser');
      if (raw) {
        const parsed = JSON.parse(raw);
        persistAuth(parsed.accessToken || parsed.token, user);
      }
      return user;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Profile update failed'));
    }
  }
);

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  await postLogout();
  localStorage.removeItem('authUser');
  return true;
});

const stored = readStoredAuth();

const initialState = {
  isAuthenticated: stored.isAuthenticated,
  adminUser: stored.adminUser,
  accessToken: stored.accessToken,
  loading: false,
  error: null,
  resetMessage: null,
  sessionExpired: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
      state.resetMessage = null;
    },
    sessionExpired(state) {
      if (!state.isAuthenticated) return;
      state.isAuthenticated = false;
      state.accessToken = null;
      state.adminUser = EMPTY_ADMIN;
      state.sessionExpired = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(bootstrapAdmin.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.accessToken) {
          state.isAuthenticated = true;
          state.adminUser = action.payload.user;
          state.accessToken = action.payload.accessToken;
        }
      })
      .addCase(bootstrapAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.sessionExpired = false;
        state.isAuthenticated = true;
        state.adminUser = action.payload.user;
        state.accessToken = action.payload.accessToken;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.accessToken) {
          state.isAuthenticated = true;
          state.adminUser = action.payload.user;
          state.accessToken = action.payload.accessToken;
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(forgetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.resetMessage = null;
      })
      .addCase(forgetPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.resetMessage = action.payload?.message || 'Recovery link sent if the account exists.';
      })
      .addCase(forgetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(unlockSession.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(unlockSession.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(unlockSession.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAdminProfile.fulfilled, (state, action) => {
        state.adminUser = action.payload;
      })
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.adminUser = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.accessToken = null;
        state.adminUser = EMPTY_ADMIN;
      });
  },
});

export const { clearAuthError, sessionExpired } = authSlice.actions;
export default authSlice.reducer;
