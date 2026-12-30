import { configureStore } from '@reduxjs/toolkit';
import layoutReducer from './slices/layoutSlice';
import authReducer, { sessionExpired } from './slices/authSlice';
import { onSessionExpired } from '../helpers/api_helper';
import usersReducer from './slices/usersSlice';
import contentReducer from './slices/contentSlice';
import saasReducer from './slices/saasSlice';
import cmsReducer from './slices/cmsSlice';

export const store = configureStore({
  reducer: {
    layout: layoutReducer,
    auth: authReducer,
    users: usersReducer,
    content: contentReducer,
    saas: saasReducer,
    cms: cmsReducer,
  },
});

onSessionExpired(() => store.dispatch(sessionExpired()));
