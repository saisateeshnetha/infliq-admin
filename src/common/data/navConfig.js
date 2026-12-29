import {
  LayoutDashboard,
  Users,
  ShieldAlert,
  Film,
  Radio,
  MapPin,
  Globe2,
  FileText,
  LifeBuoy,
  CreditCard,
  Receipt,
  Settings,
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
      { key: 'moderation', path: '/moderation', icon: ShieldAlert },
      { key: 'videos', path: '/videos', icon: Film },
      { key: 'liveStreams', path: '/live-streams', icon: Radio, dot: true },
      { key: 'events', path: '/events', icon: MapPin },
      { key: 'communities', path: '/communities', icon: Globe2 },
      { key: 'contentLegal', path: '/content-legal', icon: FileText },
      { key: 'supportCompliance', path: '/support-compliance', icon: LifeBuoy },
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
    items: [{ key: 'settings', path: '/settings', icon: Settings }],
  },
];
