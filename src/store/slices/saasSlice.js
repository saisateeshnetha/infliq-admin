import { createSlice } from '@reduxjs/toolkit';

const initialState = {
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

const saasSlice = createSlice({
  name: 'saas',
  initialState,
  reducers: {
    toggleFeatureFlag(state, action) {
      const flag = state.featureFlags.find((f) => f.id === action.payload);
      if (flag) flag.enabled = !flag.enabled;
    },
    updateInvoiceStatus(state, action) {
      const { id, status } = action.payload;
      const inv = state.invoices.find((i) => i.id === id);
      if (inv) inv.status = status;
    },
  },
});

export const { toggleFeatureFlag, updateInvoiceStatus } = saasSlice.actions;
export default saasSlice.reducer;
