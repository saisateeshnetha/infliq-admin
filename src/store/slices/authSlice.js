import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  postLogin,
  postRegister,
  postForgetPwd,
  postLogout,
  putEditProfile,
} from '../../helpers/fakebackend_helper';

const DEFAULT_USER = {
  id: 'adm-01',
  name: 'Sateesh Netha',
  email: 'admin@infliq.app',
  role: 'Super Admin',
  avatar: 'SN',
  location: 'Hyderabad, IN',
  lastLogin: 'Today, 09:42 AM',
};

function readStoredAuth() {
  try {
    const raw = localStorage.getItem('authUser');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.accessToken && parsed?.user) {
        return { isAuthenticated: true, adminUser: parsed.user, accessToken: parsed.accessToken };
      }
    }
  } catch {
    // ignore
  }
  return { isAuthenticated: false, adminUser: DEFAULT_USER, accessToken: null };
}

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await postLogin({ email, password });
      localStorage.setItem('authUser', JSON.stringify(res));
      return res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Login failed');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const res = await postRegister({ name, email, password });
      localStorage.setItem('authUser', JSON.stringify(res));
      return res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Registration failed');
    }
  }
);

export const forgetPassword = createAsyncThunk(
  'auth/forgetPassword',
  async ({ email }, { rejectWithValue }) => {
    try {
      return await postForgetPwd({ email });
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Request failed');
    }
  }
);

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await putEditProfile(payload);
      const raw = localStorage.getItem('authUser');
      if (raw) {
        const parsed = JSON.parse(raw);
        localStorage.setItem('authUser', JSON.stringify({ ...parsed, user: res.user }));
      }
      return res.user;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Profile update failed');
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
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
      state.resetMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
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
        state.isAuthenticated = true;
        state.adminUser = action.payload.user;
        state.accessToken = action.payload.accessToken;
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
        state.resetMessage = action.payload.message;
      })
      .addCase(forgetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.adminUser = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.accessToken = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
