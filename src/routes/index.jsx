import DashboardPage from '../pages/DashboardPage';
import UsersPage from '../pages/UsersPage';
import ModerationPage from '../pages/ModerationPage';
import VideosPage from '../pages/VideosPage';
import LiveStreamsPage from '../pages/LiveStreamsPage';
import EventsPage from '../pages/EventsPage';
import CommunitiesPage from '../pages/CommunitiesPage';
import SaasPlansPage from '../pages/SaasPlansPage';
import InvoicesPage from '../pages/InvoicesPage';
import SettingsPage from '../pages/SettingsPage';
import StarterPage from '../pages/starter/StarterPage';
import UserProfile from '../pages/Authentication/user-profile';

import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import RecoverPassword from '../pages/auth/RecoverPassword';
import LockScreen from '../pages/auth/LockScreen';
import Logout from '../pages/Authentication/Logout';
import TwoStepVerification from '../pages/AuthenticationInner/TwoStepVerification';
import Error404 from '../pages/errors/Error404';
import Error500 from '../pages/errors/Error500';
import PagesMaintenance from '../pages/Utility/pages-maintenance';
import PagesComingsoon from '../pages/Utility/pages-comingsoon';

export const authProtectedRoutes = [
  { path: '/dashboard', element: <DashboardPage /> },
  { path: '/users', element: <UsersPage /> },
  { path: '/moderation', element: <ModerationPage /> },
  { path: '/videos', element: <VideosPage /> },
  { path: '/live-streams', element: <LiveStreamsPage /> },
  { path: '/events', element: <EventsPage /> },
  { path: '/communities', element: <CommunitiesPage /> },
  { path: '/billing/plans', element: <SaasPlansPage /> },
  { path: '/billing/invoices', element: <InvoicesPage /> },
  { path: '/settings', element: <SettingsPage /> },
  { path: '/profile', element: <UserProfile /> },
  { path: '/starter', element: <StarterPage /> },
];

export const publicRoutes = [
  { path: '/login', element: <Login /> },
  { path: '/logout', element: <Logout /> },
  { path: '/register', element: <Register /> },
  { path: '/recover-password', element: <RecoverPassword /> },
  { path: '/pages-lock-screen', element: <LockScreen /> },
  { path: '/lock-screen', element: <LockScreen /> },
  { path: '/auth-two-step-verification', element: <TwoStepVerification /> },
  { path: '/pages-maintenance', element: <PagesMaintenance /> },
  { path: '/pages-comingsoon', element: <PagesComingsoon /> },
  { path: '/error-404', element: <Error404 /> },
  { path: '/error-500', element: <Error500 /> },
];
