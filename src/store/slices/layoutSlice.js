import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  layoutTypes,
  layoutModeTypes,
  layoutWidthTypes,
  topBarThemeTypes,
  leftSidebarTypes,
  leftSideBarThemeTypes,
} from '../../common/data/layoutConstants';
import {
  apiGetWorkspaces,
  apiGetNotifications,
  apiMarkAllNotificationsRead,
  apiAdminSearch,
} from '../../helpers/fakebackend_helper';
import { extractList, formatDateTime, getErrorMessage } from '../../helpers/normalize';

export const fetchWorkspaces = createAsyncThunk(
  'layout/fetchWorkspaces',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetWorkspaces();
      const list = extractList(res, ['workspaces', 'tenants']);
      return list.map((w) => (typeof w === 'string' ? w : w.name || w.title || w.id)).filter(Boolean);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load workspaces'));
    }
  }
);

export const fetchNotifications = createAsyncThunk(
  'layout/fetchNotifications',
  async (_, { rejectWithValue }) => {
    try {
      const res = await apiGetNotifications();
      const list = extractList(res, ['notifications']);
      return {
        notifications: list.map((n) => ({
          id: n.id || n._id,
          title: n.title || 'Notification',
          message: n.message || n.body || '',
          time: formatDateTime(n.created_at || n.createdAt),
          unread: !(n.is_read ?? n.isRead ?? false),
        })),
        unreadCount: res?.unreadCount ?? res?.data?.unreadCount ?? null,
      };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to load notifications'));
    }
  }
);

export const markAllNotificationsReadAsync = createAsyncThunk(
  'layout/markAllNotificationsRead',
  async (_, { rejectWithValue }) => {
    try {
      await apiMarkAllNotificationsRead();
      return true;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Failed to mark notifications read'));
    }
  }
);

export const runAdminSearch = createAsyncThunk(
  'layout/runAdminSearch',
  async (q, { rejectWithValue }) => {
    try {
      if (!q || !q.trim()) return null;
      return await apiAdminSearch(q.trim());
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, 'Search failed'));
    }
  }
);

const initialState = {
  layoutType: layoutTypes.VERTICAL,
  layoutModeType: layoutModeTypes.LIGHT,
  layoutWidth: layoutWidthTypes.FLUID,
  leftSideBarTheme: leftSideBarThemeTypes.LIGHT,
  leftSideBarType: leftSidebarTypes.DEFAULT,
  topbarTheme: topBarThemeTypes.LIGHT,
  isPreloader: false,
  showRightSidebar: false,
  mobileMenuOpen: false,
  direction: 'ltr',
  lang: 'en',
  activeTenant: '',
  tenantsList: [],
  notifications: [],
  unreadCount: 0,
  searchResults: null,
};

const layoutSlice = createSlice({
  name: 'layout',
  initialState,
  reducers: {
    changeLayout(state, action) {
      state.layoutType = action.payload;
    },
    changeLayoutMode(state, action) {
      state.layoutModeType = action.payload;
      if (action.payload === layoutModeTypes.DARK) {
        state.topbarTheme = topBarThemeTypes.DARK;
        state.leftSideBarTheme = leftSideBarThemeTypes.DARK;
      } else {
        state.topbarTheme = topBarThemeTypes.LIGHT;
        state.leftSideBarTheme = leftSideBarThemeTypes.LIGHT;
      }
    },
    changeLayoutWidth(state, action) {
      state.layoutWidth = action.payload;
    },
    changeSidebarTheme(state, action) {
      state.leftSideBarTheme = action.payload;
    },
    changeSidebarType(state, action) {
      state.leftSideBarType = action.payload;
    },
    changeTopbarTheme(state, action) {
      state.topbarTheme = action.payload;
    },
    changePreloader(state, action) {
      state.isPreloader = action.payload;
    },
    showRightSidebarAction(state, action) {
      state.showRightSidebar = action.payload;
    },
    setMobileMenuOpen(state, action) {
      state.mobileMenuOpen = action.payload;
    },
    changeDirection(state, action) {
      state.direction = action.payload;
    },
    setLanguage(state, action) {
      state.lang = action.payload;
      state.direction = action.payload === 'ar' ? 'rtl' : 'ltr';
    },
    setActiveTenant(state, action) {
      state.activeTenant = action.payload;
    },
    markAllNotificationsRead(state) {
      state.notifications.forEach((n) => {
        n.unread = false;
      });
      state.unreadCount = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkspaces.fulfilled, (state, action) => {
        state.tenantsList = action.payload;
        if (action.payload.length > 0 && !action.payload.includes(state.activeTenant)) {
          state.activeTenant = action.payload[0];
        }
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.notifications = action.payload.notifications;
        state.unreadCount =
          action.payload.unreadCount !== null
            ? action.payload.unreadCount
            : action.payload.notifications.filter((n) => n.unread).length;
      })
      .addCase(markAllNotificationsReadAsync.fulfilled, (state) => {
        state.notifications.forEach((n) => {
          n.unread = false;
        });
        state.unreadCount = 0;
      })
      .addCase(runAdminSearch.fulfilled, (state, action) => {
        state.searchResults = action.payload;
      });
  },
});

export const {
  changeLayout,
  changeLayoutMode,
  changeLayoutWidth,
  changeSidebarTheme,
  changeSidebarType,
  changeTopbarTheme,
  changePreloader,
  showRightSidebarAction,
  setMobileMenuOpen,
  changeDirection,
  setLanguage,
  setActiveTenant,
  markAllNotificationsRead,
} = layoutSlice.actions;

export default layoutSlice.reducer;
