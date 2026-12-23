import {
  LayoutDashboard,
  Users,
  ShieldAlert,
  Film,
  Radio,
  MapPin,
  Globe2,
  CreditCard,
  Receipt,
  Settings,
  FileText,
  Lock,
  AlertTriangle,
} from 'lucide-react';

export const NAV_GROUPS = [
  {
    key: 'menu',
    items: [{ key: 'dashboard', path: '/dashboard', icon: LayoutDashboard }],
  },
  {
    key: 'infliqModules',
    items: [
      { key: 'users', path: '/users', icon: Users },
      { key: 'moderation', path: '/moderation', icon: ShieldAlert, badge: '1' },
      { key: 'videos', path: '/videos', icon: Film },
      { key: 'liveStreams', path: '/live-streams', icon: Radio, dot: true },
      { key: 'events', path: '/events', icon: MapPin },
      { key: 'communities', path: '/communities', icon: Globe2 },
    ],
  },
  {
    key: 'saasBilling',
    items: [
      { key: 'plans', path: '/billing/plans', icon: CreditCard },
      { key: 'invoices', path: '/billing/invoices', icon: Receipt },
    ],
  },
  {
    key: 'starterPages',
    items: [
      { key: 'starterBlank', path: '/starter', icon: FileText },
      { key: 'authPages', path: '/login', icon: Lock },
      { key: 'errorPages', path: '/error-404', icon: AlertTriangle },
      { key: 'settings', path: '/settings', icon: Settings },
    ],
  },
];
