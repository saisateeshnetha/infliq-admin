import { createSlice } from '@reduxjs/toolkit';
import {
  layoutTypes,
  layoutModeTypes,
  layoutWidthTypes,
  topBarThemeTypes,
  leftSidebarTypes,
  leftSideBarThemeTypes,
} from '../../common/data/layoutConstants';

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
  activeTenant: 'INFLIQ Global',
  tenantsList: ['INFLIQ Global', 'Creator Studio EU', 'Pulse APAC', 'Enterprise Media'],
  notifications: [
    {
      id: 'n-1',
      title: 'Creator verification request',
      message: 'Aarav Mehta (@aarav.creates) submitted ID verification.',
      time: '3 min ago',
      unread: true,
    },
    {
      id: 'n-2',
      title: 'Flagged Vision stream',
      message: 'Automated AI Guard flagged 1 live room for review.',
      time: '18 min ago',
      unread: true,
    },
    {
      id: 'n-3',
      title: 'Enterprise plan renewal',
      message: 'Quantum Builders renewed Brand Studio annual plan ($1,188).',
      time: '1 hour ago',
      unread: false,
    },
  ],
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
    },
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
