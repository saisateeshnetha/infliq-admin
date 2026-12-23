import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  apiGetUsers,
  apiCreateUser,
  apiUpdateUser,
  apiDeleteUser,
} from '../../helpers/fakebackend_helper';

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  return await apiGetUsers();
});

export const createUserAsync = createAsyncThunk('users/createUser', async (payload) => {
  return await apiCreateUser(payload);
});

export const updateUserAsync = createAsyncThunk('users/updateUser', async ({ id, data }) => {
  return await apiUpdateUser(id, data);
});

export const deleteUserAsync = createAsyncThunk('users/deleteUser', async (id) => {
  await apiDeleteUser(id);
  return id;
});

const initialState = {
  items: [
    {
      id: 'USR-1042',
      name: 'Daniel Vance',
      handle: '@daniel.v',
      email: 'daniel@infliq.app',
      role: 'Creator',
      plan: 'Creator Pro',
      followers: '148.2K',
      engagement: '6.8%',
      verified: true,
      status: 'Active',
      joined: '2026-02-14',
      region: 'London, UK',
    },
    {
      id: 'USR-1043',
      name: 'Rizwana Khan',
      handle: '@rizwana.studio',
      email: 'rizwana@infliq.app',
      role: 'Creator',
      plan: 'Brand Studio',
      followers: '312.5K',
      engagement: '8.4%',
      verified: true,
      status: 'Active',
      joined: '2026-01-22',
      region: 'Dubai, UAE',
    },
    {
      id: 'USR-1044',
      name: 'Aarav Mehta',
      handle: '@aarav.creates',
      email: 'aarav.m@infliq.app',
      role: 'Creator',
      plan: 'Starter',
      followers: '42.9K',
      engagement: '5.1%',
      verified: false,
      status: 'Pending',
      joined: '2026-09-04',
      region: 'Mumbai, IN',
    },
    {
      id: 'USR-1045',
      name: 'Elena Rostova',
      handle: '@elena.vision',
      email: 'elena@infliq.app',
      role: 'Community Lead',
      plan: 'Enterprise',
      followers: '520.0K',
      engagement: '9.2%',
      verified: true,
      status: 'Active',
      joined: '2025-11-18',
      region: 'Berlin, DE',
    },
    {
      id: 'USR-1046',
      name: 'Marcus Chen',
      handle: '@marcus.pulse',
      email: 'marcus.c@infliq.app',
      role: 'Member',
      plan: 'Starter',
      followers: '8.4K',
      engagement: '3.2%',
      verified: false,
      status: 'Suspended',
      joined: '2026-07-11',
      region: 'Singapore, SG',
    },
    {
      id: 'USR-1047',
      name: 'Sofia Alvarez',
      handle: '@sofia.reels',
      email: 'sofia@infliq.app',
      role: 'Creator',
      plan: 'Creator Pro',
      followers: '96.1K',
      engagement: '7.1%',
      verified: true,
      status: 'Active',
      joined: '2026-04-29',
      region: 'Madrid, ES',
    },
  ],
  loading: false,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    toggleVerifyUser(state, action) {
      const user = state.items.find((u) => u.id === action.payload);
      if (user) {
        user.verified = !user.verified;
        if (user.status === 'Pending' && user.verified) {
          user.status = 'Active';
        }
        apiUpdateUser(user.id, { verified: user.verified, status: user.status }).catch(() => {});
      }
    },
    updateUserStatus(state, action) {
      const { id, status } = action.payload;
      const user = state.items.find((u) => u.id === id);
      if (user) {
        user.status = status;
        apiUpdateUser(id, { status }).catch(() => {});
      }
    },
    addUser(state, action) {
      const created = {
        id: `USR-${Math.floor(1050 + Math.random() * 900)}`,
        followers: '0',
        engagement: '0.0%',
        verified: false,
        status: 'Active',
        joined: new Date().toISOString().slice(0, 10),
        ...action.payload,
      };
      state.items.unshift(created);
      apiCreateUser(action.payload).catch(() => {});
    },
    deleteUser(state, action) {
      state.items = state.items.filter((u) => u.id !== action.payload);
      apiDeleteUser(action.payload).catch(() => {});
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(createUserAsync.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateUserAsync.fulfilled, (state, action) => {
        const idx = state.items.findIndex((u) => u.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteUserAsync.fulfilled, (state, action) => {
        state.items = state.items.filter((u) => u.id !== action.payload);
      });
  },
});

export const { toggleVerifyUser, updateUserStatus, addUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
