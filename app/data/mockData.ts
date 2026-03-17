export interface Organization {
  id: string;
  name: string;
  plan: 'free' | 'starter' | 'pro' | 'enterprise';
  members: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  orgId: string;
  avatar: string;
  lastActive: string;
}

export interface Integration {
  id: string;
  name: string;
  type: 'analytics' | 'payment' | 'ecommerce' | 'crm' | 'email';
  status: 'connected' | 'disconnected' | 'error';
  icon: string;
  lastSync: string;
  dataPoints: number;
}

export interface KPI {
  id: string;
  name: string;
  value: number;
  previousValue: number;
  unit: string;
  trend: 'up' | 'down' | 'flat';
  source: string;
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  type: 'warning' | 'opportunity' | 'trend' | 'anomaly';
  impact: 'high' | 'medium' | 'low';
  source: string;
  createdAt: string;
  actionable: boolean;
}

export interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface TrafficData {
  date: string;
  visitors: number;
  pageViews: number;
  bounceRate: number;
}

export interface ConversionData {
  stage: string;
  count: number;
  rate: number;
}

export const organization: Organization = {
  id: 'ORG-001',
  name: 'Acme Corp',
  plan: 'pro',
  members: 8,
  createdAt: '2024-01-15',
};

export const users: User[] = [
  { id: 'USR-001', name: 'Sarah Chen', email: 'sarah@acme.com', role: 'owner', orgId: 'ORG-001', avatar: 'SC', lastActive: '2025-03-17T10:30:00Z' },
  { id: 'USR-002', name: 'James Wilson', email: 'james@acme.com', role: 'admin', orgId: 'ORG-001', avatar: 'JW', lastActive: '2025-03-17T09:15:00Z' },
  { id: 'USR-003', name: 'Maria Garcia', email: 'maria@acme.com', role: 'member', orgId: 'ORG-001', avatar: 'MG', lastActive: '2025-03-16T14:20:00Z' },
  { id: 'USR-004', name: 'David Kim', email: 'david@acme.com', role: 'member', orgId: 'ORG-001', avatar: 'DK', lastActive: '2025-03-15T11:45:00Z' },
  { id: 'USR-005', name: 'Emily Brown', email: 'emily@acme.com', role: 'viewer', orgId: 'ORG-001', avatar: 'EB', lastActive: '2025-03-14T16:00:00Z' },
];

export const integrations: Integration[] = [
  { id: 'INT-001', name: 'Stripe', type: 'payment', status: 'connected', icon: '💳', lastSync: '2025-03-17T10:00:00Z', dataPoints: 15420 },
  { id: 'INT-002', name: 'Google Analytics', type: 'analytics', status: 'connected', icon: '📊', lastSync: '2025-03-17T09:45:00Z', dataPoints: 89200 },
  { id: 'INT-003', name: 'Shopify', type: 'ecommerce', status: 'connected', icon: '🛍️', lastSync: '2025-03-17T08:30:00Z', dataPoints: 23100 },
  { id: 'INT-004', name: 'HubSpot', type: 'crm', status: 'disconnected', icon: '🔄', lastSync: '2025-03-10T12:00:00Z', dataPoints: 0 },
  { id: 'INT-005', name: 'Mailchimp', type: 'email', status: 'connected', icon: '📧', lastSync: '2025-03-17T07:00:00Z', dataPoints: 4500 },
  { id: 'INT-006', name: 'QuickBooks', type: 'payment', status: 'error', icon: '📒', lastSync: '2025-03-15T14:00:00Z', dataPoints: 8700 },
];

export const kpis: KPI[] = [
  { id: 'KPI-001', name: 'Monthly Revenue', value: 48250, previousValue: 42100, unit: '$', trend: 'up', source: 'Stripe' },
  { id: 'KPI-002', name: 'Active Customers', value: 1284, previousValue: 1190, unit: '', trend: 'up', source: 'Shopify' },
  { id: 'KPI-003', name: 'Conversion Rate', value: 3.8, previousValue: 4.1, unit: '%', trend: 'down', source: 'Google Analytics' },
  { id: 'KPI-004', name: 'Avg Order Value', value: 67.5, previousValue: 62.3, unit: '$', trend: 'up', source: 'Shopify' },
  { id: 'KPI-005', name: 'Churn Rate', value: 2.1, previousValue: 2.8, unit: '%', trend: 'down', source: 'Stripe' },
  { id: 'KPI-006', name: 'Email Open Rate', value: 24.5, previousValue: 22.1, unit: '%', trend: 'up', source: 'Mailchimp' },
];

export const insights: Insight[] = [
  {
    id: 'INS-001',
    title: 'Conversion rate dropped 18% this week',
    description: 'Your conversion rate decreased from 4.1% to 3.8% after ad spend increased. Consider adjusting campaign targeting or reviewing landing page performance.',
    type: 'warning',
    impact: 'high',
    source: 'Google Analytics + Stripe',
    createdAt: '2025-03-17T08:00:00Z',
    actionable: true,
  },
  {
    id: 'INS-002',
    title: 'Revenue trending 15% above forecast',
    description: 'Based on current trajectory, monthly revenue will exceed the $50K target. The growth is primarily driven by a 23% increase in repeat purchases.',
    type: 'trend',
    impact: 'high',
    source: 'Stripe + Shopify',
    createdAt: '2025-03-16T14:00:00Z',
    actionable: false,
  },
  {
    id: 'INS-003',
    title: 'Unusual spike in cart abandonment',
    description: 'Cart abandonment rate jumped to 78% yesterday, compared to the 65% average. This correlates with a new checkout flow deployed on March 15.',
    type: 'anomaly',
    impact: 'high',
    source: 'Shopify + Google Analytics',
    createdAt: '2025-03-16T10:30:00Z',
    actionable: true,
  },
  {
    id: 'INS-004',
    title: 'Top-performing email campaign identified',
    description: 'The "Spring Sale Preview" campaign achieved a 34% open rate and 8.2% click rate, outperforming your average by 40%. Consider replicating this format.',
    type: 'opportunity',
    impact: 'medium',
    source: 'Mailchimp',
    createdAt: '2025-03-15T16:00:00Z',
    actionable: true,
  },
  {
    id: 'INS-005',
    title: 'Customer lifetime value increasing',
    description: 'Average CLV has grown 12% over the past quarter, reaching $285. Loyalty program members show 2.3x higher CLV than non-members.',
    type: 'trend',
    impact: 'medium',
    source: 'Stripe + Shopify',
    createdAt: '2025-03-14T09:00:00Z',
    actionable: false,
  },
  {
    id: 'INS-006',
    title: 'Mobile traffic overtaking desktop',
    description: '62% of your traffic now comes from mobile devices, up from 54% last quarter. However, mobile conversion is 40% lower than desktop. Optimize mobile checkout.',
    type: 'opportunity',
    impact: 'high',
    source: 'Google Analytics',
    createdAt: '2025-03-13T11:00:00Z',
    actionable: true,
  },
];

export const revenueData: RevenueData[] = [
  { month: 'Sep', revenue: 32000, expenses: 24000, profit: 8000 },
  { month: 'Oct', revenue: 35500, expenses: 25200, profit: 10300 },
  { month: 'Nov', revenue: 38200, expenses: 26100, profit: 12100 },
  { month: 'Dec', revenue: 45000, expenses: 28500, profit: 16500 },
  { month: 'Jan', revenue: 42100, expenses: 27800, profit: 14300 },
  { month: 'Feb', revenue: 44800, expenses: 28200, profit: 16600 },
  { month: 'Mar', revenue: 48250, expenses: 29100, profit: 19150 },
];

export const trafficData: TrafficData[] = [
  { date: 'Mon', visitors: 2400, pageViews: 6200, bounceRate: 42 },
  { date: 'Tue', visitors: 2800, pageViews: 7100, bounceRate: 38 },
  { date: 'Wed', visitors: 3200, pageViews: 8400, bounceRate: 35 },
  { date: 'Thu', visitors: 2900, pageViews: 7600, bounceRate: 40 },
  { date: 'Fri', visitors: 3100, pageViews: 8100, bounceRate: 37 },
  { date: 'Sat', visitors: 1800, pageViews: 4200, bounceRate: 52 },
  { date: 'Sun', visitors: 1500, pageViews: 3500, bounceRate: 55 },
];

export const conversionFunnel: ConversionData[] = [
  { stage: 'Visitors', count: 18200, rate: 100 },
  { stage: 'Product Views', count: 9800, rate: 53.8 },
  { stage: 'Add to Cart', count: 3920, rate: 40.0 },
  { stage: 'Checkout', count: 1568, rate: 40.0 },
  { stage: 'Purchase', count: 691, rate: 44.1 },
];

export const plans = [
  { name: 'Free', price: 0, features: ['1 integration', '100 data points/day', 'Basic dashboard', '1 team member'], current: false },
  { name: 'Starter', price: 29, features: ['3 integrations', '10K data points/day', 'Custom dashboards', '3 team members', 'Email alerts'], current: false },
  { name: 'Pro', price: 79, features: ['Unlimited integrations', '100K data points/day', 'AI insights', '10 team members', 'Priority support', 'API access'], current: true },
  { name: 'Enterprise', price: 199, features: ['Everything in Pro', 'Unlimited data points', 'Custom AI models', 'Unlimited members', 'SLA guarantee', 'Dedicated support'], current: false },
];

export const notifications = [
  { id: 'NOT-001', title: 'Conversion rate alert', message: 'Conversion dropped below 4% threshold', type: 'alert' as const, read: false, createdAt: '2025-03-17T08:00:00Z' },
  { id: 'NOT-002', title: 'Integration sync complete', message: 'Stripe data synced successfully (15,420 records)', type: 'info' as const, read: false, createdAt: '2025-03-17T10:00:00Z' },
  { id: 'NOT-003', title: 'New insight available', message: 'Revenue trending above forecast — view details', type: 'insight' as const, read: true, createdAt: '2025-03-16T14:00:00Z' },
  { id: 'NOT-004', title: 'QuickBooks sync error', message: 'Authentication expired. Please reconnect.', type: 'error' as const, read: false, createdAt: '2025-03-15T14:00:00Z' },
];
