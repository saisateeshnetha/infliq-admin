// Persistent localStorage-backed mock API adapter for Axios
const DB_KEY = 'infliq_admin_mock_db_v1';

const DEFAULT_DB = {
  adminUser: {
    id: 'adm-01',
    name: 'Sateesh Netha',
    email: 'admin@infliq.app',
    role: 'Super Admin',
    avatar: 'SN',
    location: 'Hyderabad, IN',
    lastLogin: 'Today, 09:42 AM',
  },
  users: [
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
  posts: [
    {
      id: 'PST-401',
      title: 'Exploring global creative tech in Tokyo',
      author: 'Daniel Vance',
      module: 'Feed',
      layout: 'five-bento',
      likes: 1420,
      comments: 84,
      reports: 0,
      status: 'Published',
      createdAt: '2026-12-22 14:20',
    },
    {
      id: 'PST-402',
      title: 'Behind the scenes: INFLIQ Spatial Web Summit',
      author: 'Elena Rostova',
      module: 'Buzz',
      layout: 'four-hero',
      likes: 3890,
      comments: 215,
      reports: 1,
      status: 'Published',
      createdAt: '2026-12-22 11:05',
    },
    {
      id: 'PST-403',
      title: 'Unverified crypto giveaway promotion',
      author: 'Marcus Chen',
      module: 'Feed',
      layout: 'three-split',
      likes: 19,
      comments: 4,
      reports: 14,
      status: 'Flagged',
      createdAt: '2026-12-21 22:40',
    },
    {
      id: 'PST-404',
      title: '24h Studio Live Drop & Merch Teaser',
      author: 'Rizwana Khan',
      module: 'Stories',
      layout: 'four-wide-bottom',
      likes: 2110,
      comments: 130,
      reports: 0,
      status: 'Published',
      createdAt: '2026-12-21 18:15',
    },
  ],
  videos: [
    {
      id: 'VID-201',
      title: '60s Creator Cut: Neon Tokyo',
      creator: 'Daniel Vance',
      type: 'Shorts',
      duration: '0:58',
      views: '184.2K',
      category: 'Travel & Tech',
      featured: true,
      status: 'Approved',
    },
    {
      id: 'VID-202',
      title: 'Future of Spatial Web & Real-Time Communities',
      creator: 'Elena Rostova',
      type: 'Vision',
      duration: '18:42',
      views: '92.4K',
      category: 'Keynote',
      featured: true,
      status: 'Approved',
    },
    {
      id: 'VID-203',
      title: 'Late Night Beatmaking Session',
      creator: 'Sofia Alvarez',
      type: 'Shorts',
      duration: '0:45',
      views: '54.1K',
      category: 'Music',
      featured: false,
      status: 'Pending Review',
    },
    {
      id: 'VID-204',
      title: 'AI Filter Engine Deep Dive',
      creator: 'Aarav Mehta',
      type: 'Vision',
      duration: '12:15',
      views: '31.8K',
      category: 'Engineering',
      featured: false,
      status: 'Approved',
    },
  ],
  liveStreams: [
    {
      id: 'LIV-881',
      title: 'Live Q&A: Creator Monetization 2027',
      host: 'Rizwana Khan',
      viewers: 1842,
      bitrate: '6.2 Mbps',
      region: 'eu-central',
      status: 'Live',
    },
    {
      id: 'LIV-882',
      title: 'Quantum Builders Weekly Townhall',
      host: 'Elena Rostova',
      viewers: 940,
      bitrate: '5.4 Mbps',
      region: 'ap-south',
      status: 'Live',
    },
    {
      id: 'LIV-883',
      title: 'Midnight Lo-Fi Visuals Stream',
      host: 'Sofia Alvarez',
      viewers: 0,
      bitrate: '—',
      region: 'eu-west',
      status: 'Ended',
    },
  ],
  communities: [
    {
      id: 'COM-101',
      name: 'Quantum Builders',
      category: 'Tech & AI',
      country: 'Global',
      members: '24.8K',
      postsToday: 142,
      verified: true,
      status: 'Active',
    },
    {
      id: 'COM-102',
      name: 'Spatial Filmmakers',
      category: 'Cinema & Vision',
      country: 'UK',
      members: '16.2K',
      postsToday: 89,
      verified: true,
      status: 'Active',
    },
    {
      id: 'COM-103',
      name: 'Tokyo Pulse Collective',
      category: 'Events & Culture',
      country: 'Japan',
      members: '11.4K',
      postsToday: 64,
      verified: false,
      status: 'Active',
    },
  ],
  events: [
    {
      id: 'EVT-501',
      title: 'INFLIQ Global Summit 2026',
      city: 'London, UK',
      date: '2026-12-28',
      price: '$49',
      attendees: 1250,
      status: 'Published',
    },
    {
      id: 'EVT-502',
      title: 'Tokyo Pulse Creator Meetup',
      city: 'Tokyo, JP',
      date: '2027-01-12',
      price: 'Free',
      attendees: 480,
      status: 'Published',
    },
    {
      id: 'EVT-503',
      title: 'Dubai Visionary Gala',
      city: 'Dubai, UAE',
      date: '2027-01-24',
      price: '$120',
      attendees: 310,
      status: 'Draft',
    },
  ],
  hashtags: [
    { rank: 1, tag: '#INFLIQPulse', views: '4.8M', growth: '+34%', pinned: true },
    { rank: 2, tag: '#SpatialWeb', views: '2.9M', growth: '+21%', pinned: true },
    { rank: 3, tag: '#CreatorEconomy', views: '1.7M', growth: '+18%', pinned: false },
    { rank: 4, tag: '#VisionReels', views: '980K', growth: '+12%', pinned: false },
  ],
  plans: [
    {
      id: 'PLN-STARTER',
      name: 'Starter',
      price: '$0',
      period: '/month',
      subscribers: '48,210',
      mrr: '$0',
      features: ['Feed & Buzz Access', '60s Shorts Upload', 'Standard Analytics'],
      highlight: false,
    },
    {
      id: 'PLN-CREATOR',
      name: 'Creator Pro',
      price: '$29',
      period: '/month',
      subscribers: '12,480',
      mrr: '$361,920',
      features: ['Verified Badge', '4K Vision Uploads', 'LiveKit HD Streaming', 'AI Tagging'],
      highlight: true,
    },
    {
      id: 'PLN-STUDIO',
      name: 'Brand Studio',
      price: '$99',
      period: '/month',
      subscribers: '3,190',
      mrr: '$315,810',
      features: ['Multi-seat Workspace', 'Global Pulse Event Pins', 'Custom Community Domain'],
      highlight: false,
    },
    {
      id: 'PLN-ENTERPRISE',
      name: 'Enterprise',
      price: '$299',
      period: '/month',
      subscribers: '640',
      mrr: '$191,360',
      features: ['Dedicated Edge CDN', 'Custom SLA & RBAC', 'API & Webhook Access'],
      highlight: false,
    },
  ],
  invoices: [
    {
      id: '#SK2540',
      customer: 'Quantum Builders',
      plan: 'Enterprise',
      date: '22 Dec, 2026',
      amount: '$299.00',
      status: 'Paid',
      method: 'Stripe •••• 4242',
    },
    {
      id: '#SK2541',
      customer: 'Rizwana Studio',
      plan: 'Brand Studio',
      date: '21 Dec, 2026',
      amount: '$99.00',
      status: 'Paid',
      method: 'Visa •••• 8819',
    },
    {
      id: '#SK2542',
      customer: 'Daniel Vance',
      plan: 'Creator Pro',
      date: '21 Dec, 2026',
      amount: '$29.00',
      status: 'Pending',
      method: 'PayPal',
    },
    {
      id: '#SK2543',
      customer: 'Tokyo Pulse Collective',
      plan: 'Brand Studio',
      date: '20 Dec, 2026',
      amount: '$99.00',
      status: 'Refund',
      method: 'Mastercard •••• 1094',
    },
    {
      id: '#SK2544',
      customer: 'Sofia Alvarez',
      plan: 'Creator Pro',
      date: '19 Dec, 2026',
      amount: '$29.00',
      status: 'Paid',
      method: 'Apple Pay',
    },
  ],
  featureFlags: [
    {
      id: 'ff-ai-rec',
      name: 'AI Recommendation Engine',
      description: 'Personalized Feed & Shorts ranking via TensorFlow.js & edge embeddings',
      enabled: true,
    },
    {
      id: 'ff-livekit',
      name: 'LiveKit Ultra-Low Latency',
      description: 'Sub-300ms WebRTC live broadcasting for verified creators',
      enabled: true,
    },
    {
      id: 'ff-pulse-map',
      name: 'Global Pulse Geo-Map',
      description: 'Interactive city event pins and trending hashtag heatmaps',
      enabled: true,
    },
    {
      id: 'ff-auto-mod',
      name: 'Automated AI Content Guard',
      description: 'Pre-publish NSFW & spam screening on Stories and Buzz',
      enabled: true,
    },
    {
      id: 'ff-crypto-tip',
      name: 'Instant Creator Payouts',
      description: 'Same-day creator revenue settlements for Creator Pro+ tiers',
      enabled: false,
    },
  ],
};

function loadDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  localStorage.setItem(DB_KEY, JSON.stringify(DEFAULT_DB));
  return JSON.parse(JSON.stringify(DEFAULT_DB));
}

function saveDb(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

const delay = (ms = 120) => new Promise((res) => setTimeout(res, ms));

export async function mockAxiosAdapter(config) {
  await delay(120);
  const method = (config.method || 'get').toLowerCase();
  const url = config.url || '';
  const body = typeof config.data === 'string' ? JSON.parse(config.data || '{}') : config.data || {};
  const db = loadDb();

  const ok = (data) => ({ data, status: 200, statusText: 'OK', headers: {}, config });
  const fail = (status, message) => {
    const err = new Error(message);
    err.response = { status, data: { message } };
    return Promise.reject(err);
  };

  // Auth endpoints
  if (url === '/api/auth/login' && method === 'post') {
    if (!body.email || !body.password) {
      return fail(400, 'Email and password are required.');
    }
    const user = { ...db.adminUser, email: body.email };
    db.adminUser = user;
    saveDb(db);
    return ok({
      user,
      accessToken: `infliq_jwt_${Date.now().toString(36)}`,
      refreshToken: `infliq_ref_${Date.now().toString(36)}`,
    });
  }

  if (url === '/api/auth/register' && method === 'post') {
    const user = {
      ...db.adminUser,
      name: body.name || 'Workspace Admin',
      email: body.email || 'admin@infliq.app',
      avatar: (body.name || 'WA').slice(0, 2).toUpperCase(),
    };
    db.adminUser = user;
    saveDb(db);
    return ok({
      user,
      accessToken: `infliq_jwt_${Date.now().toString(36)}`,
    });
  }

  if (url === '/api/auth/forget-pwd' && method === 'post') {
    return ok({ message: `Recovery email dispatched to ${body.email}` });
  }

  if (url === '/api/auth/logout' && method === 'post') {
    return ok({ success: true });
  }

  if (url === '/api/auth/profile' && method === 'put') {
    db.adminUser = { ...db.adminUser, ...body };
    saveDb(db);
    return ok({ user: db.adminUser });
  }

  // Users CRUD
  if (url === '/api/users' && method === 'get') return ok(db.users);
  if (url === '/api/users' && method === 'post') {
    const newUser = {
      id: `USR-${Math.floor(1050 + Math.random() * 900)}`,
      followers: '0',
      engagement: '0.0%',
      verified: false,
      status: 'Active',
      joined: new Date().toISOString().slice(0, 10),
      ...body,
    };
    db.users.unshift(newUser);
    saveDb(db);
    return ok(newUser);
  }
  if (url.startsWith('/api/users/') && method === 'patch') {
    const id = url.split('/').pop();
    const idx = db.users.findIndex((u) => u.id === id);
    if (idx === -1) return fail(404, 'User not found');
    db.users[idx] = { ...db.users[idx], ...body };
    saveDb(db);
    return ok(db.users[idx]);
  }
  if (url.startsWith('/api/users/') && method === 'delete') {
    const id = url.split('/').pop();
    db.users = db.users.filter((u) => u.id !== id);
    saveDb(db);
    return ok({ deleted: true, id });
  }

  // Moderation Posts
  if (url === '/api/moderation/posts' && method === 'get') return ok(db.posts);
  if (url.startsWith('/api/moderation/posts/') && method === 'patch') {
    const id = url.split('/').pop();
    const idx = db.posts.findIndex((p) => p.id === id);
    if (idx !== -1) {
      db.posts[idx] = { ...db.posts[idx], ...body };
      if (body.status === 'Published') db.posts[idx].reports = 0;
      saveDb(db);
      return ok(db.posts[idx]);
    }
  }

  // Videos
  if (url === '/api/videos' && method === 'get') return ok(db.videos);
  if (url.startsWith('/api/videos/') && method === 'patch') {
    const id = url.split('/').pop();
    const idx = db.videos.findIndex((v) => v.id === id);
    if (idx !== -1) {
      db.videos[idx] = { ...db.videos[idx], ...body };
      saveDb(db);
      return ok(db.videos[idx]);
    }
  }

  // Live Streams
  if (url === '/api/live-streams' && method === 'get') return ok(db.liveStreams);
  if (url.startsWith('/api/live-streams/') && method === 'patch') {
    const id = url.split('/').pop();
    const idx = db.liveStreams.findIndex((s) => s.id === id);
    if (idx !== -1) {
      db.liveStreams[idx] = { ...db.liveStreams[idx], ...body };
      saveDb(db);
      return ok(db.liveStreams[idx]);
    }
  }

  // Events & Hashtags
  if (url === '/api/events' && method === 'get') return ok(db.events);
  if (url.startsWith('/api/events/') && method === 'patch') {
    const id = url.split('/').pop();
    const idx = db.events.findIndex((e) => e.id === id);
    if (idx !== -1) {
      db.events[idx] = { ...db.events[idx], ...body };
      saveDb(db);
      return ok(db.events[idx]);
    }
  }
  if (url === '/api/hashtags' && method === 'get') return ok(db.hashtags);
  if (url.startsWith('/api/hashtags/') && method === 'patch') {
    const rank = Number(url.split('/').pop());
    const idx = db.hashtags.findIndex((h) => h.rank === rank);
    if (idx !== -1) {
      db.hashtags[idx] = { ...db.hashtags[idx], ...body };
      saveDb(db);
      return ok(db.hashtags[idx]);
    }
  }

  // Communities
  if (url === '/api/communities' && method === 'get') return ok(db.communities);
  if (url.startsWith('/api/communities/') && method === 'patch') {
    const id = url.split('/').pop();
    const idx = db.communities.findIndex((c) => c.id === id);
    if (idx !== -1) {
      db.communities[idx] = { ...db.communities[idx], ...body };
      saveDb(db);
      return ok(db.communities[idx]);
    }
  }

  // SaaS Plans, Invoices & Feature Flags
  if (url === '/api/saas/plans' && method === 'get') return ok(db.plans);
  if (url === '/api/saas/invoices' && method === 'get') return ok(db.invoices);
  if (url.startsWith('/api/saas/invoices/') && method === 'patch') {
    const id = decodeURIComponent(url.split('/').pop());
    const idx = db.invoices.findIndex((i) => i.id === id);
    if (idx !== -1) {
      db.invoices[idx] = { ...db.invoices[idx], ...body };
      saveDb(db);
      return ok(db.invoices[idx]);
    }
  }
  if (url === '/api/settings/flags' && method === 'get') return ok(db.featureFlags);
  if (url.startsWith('/api/settings/flags/') && method === 'patch') {
    const id = url.split('/').pop();
    const idx = db.featureFlags.findIndex((f) => f.id === id);
    if (idx !== -1) {
      db.featureFlags[idx] = { ...db.featureFlags[idx], ...body };
      saveDb(db);
      return ok(db.featureFlags[idx]);
    }
  }

  return fail(404, `Unhandled API route: ${method.toUpperCase()} ${url}`);
}
