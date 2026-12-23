import { createSlice } from '@reduxjs/toolkit';

const initialState = {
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
};

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    updatePostStatus(state, action) {
      const { id, status } = action.payload;
      const post = state.posts.find((p) => p.id === id);
      if (post) {
        post.status = status;
        if (status === 'Published') post.reports = 0;
      }
    },
    updateVideoStatus(state, action) {
      const { id, status } = action.payload;
      const video = state.videos.find((v) => v.id === id);
      if (video) video.status = status;
    },
    toggleVideoFeatured(state, action) {
      const video = state.videos.find((v) => v.id === action.payload);
      if (video) video.featured = !video.featured;
    },
    endLiveStream(state, action) {
      const stream = state.liveStreams.find((s) => s.id === action.payload);
      if (stream) {
        stream.status = 'Ended';
        stream.viewers = 0;
        stream.bitrate = '—';
      }
    },
    toggleCommunityVerified(state, action) {
      const comm = state.communities.find((c) => c.id === action.payload);
      if (comm) comm.verified = !comm.verified;
    },
    toggleEventStatus(state, action) {
      const evt = state.events.find((e) => e.id === action.payload);
      if (evt) evt.status = evt.status === 'Published' ? 'Draft' : 'Published';
    },
    toggleHashtagPinned(state, action) {
      const tag = state.hashtags.find((h) => h.rank === action.payload);
      if (tag) tag.pinned = !tag.pinned;
    },
  },
});

export const {
  updatePostStatus,
  updateVideoStatus,
  toggleVideoFeatured,
  endLiveStream,
  toggleCommunityVerified,
  toggleEventStatus,
  toggleHashtagPinned,
} = contentSlice.actions;

export default contentSlice.reducer;
