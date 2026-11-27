// Data for GWF Admin Dashboard

export const SIDEBAR_NAV = [
  {
    section: 'OVERVIEW',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'grid', active: true },
    ],
  },
  {
    section: 'PIPELINE',
    items: [
      { id: 'applications', label: 'Applications', icon: 'file-text', badge: '1' },
      { id: 'investors', label: 'Investors', icon: 'users' },
      { id: 'deal-matching', label: 'Deal matching', icon: 'git-merge', badge: '1' },
      { id: 'offers-terms', label: 'Offers & terms', icon: 'handshake', badge: '2' },
    ],
  },
  {
    section: 'MONEY',
    items: [
      { id: 'fee-config', label: 'Fee configuration', icon: 'receipt' },
      { id: 'funding-ledger', label: 'Funding ledger', icon: 'landmark' },
      { id: 'profit-distributions', label: 'Profit & distributions', icon: 'pie-chart' },
    ],
  },
  {
    section: 'ORGANISATION',
    items: [
      { id: 'agreements', label: 'Agreements', icon: 'file-check' },
      { id: 'content-cms', label: 'Content (CMS)', icon: 'layout' },
      { id: 'staff-activity', label: 'Staff & activity', icon: 'user-check' },
      { id: 'reports', label: 'Reports', icon: 'bar-chart' },
    ],
  },
];

export const PLATFORM_HEALTH = [
  { label: 'API uptime (30d)', value: '99.94%' },
  { label: 'Payment gateway', value: 'Sandbox' },
  { label: 'SMS provider', value: 'Sandbox' },
  { label: 'Background jobs', value: 'Healthy' },
];

export const CRITICAL_APPROVALS = [
  { label: 'LIVE_FINANCIAL_OPERATIONS_ENABLED', isToggle: true, value: 'OFF' },
  { label: 'Deals above PKR 5M awaiting sign-off', value: '0' },
  { label: 'Admin invitations pending', value: '0' },
];

export const SECURITY_ALERTS = [
  '5 failed sign-ins for finance@gwf.demo from 39.45.12.208 · 07:12',
  'Staff account without MFA: Maria Iqbal (suspended)',
];

export const METRIC_CARDS = [
  // Row 1
  {
    id: 'total-applications',
    title: 'Total applications',
    value: '16',
    subtext: '5 pending review',
    hasLink: true,
    icon: 'file-text',
    color: 'purple',
  },
  {
    id: 'pending-reviews',
    title: 'Pending reviews',
    value: '5',
    subtext: 'Fee paid to due diligence',
    hasLink: false,
    icon: 'hourglass',
    color: 'amber',
  },
  {
    id: 'approved-declined',
    title: 'Approved · declined',
    value: '4 · 1',
    subtext: 'All time (demo)',
    hasLink: false,
    icon: 'check-circle',
    color: 'purple',
  },
  {
    id: 'funding-requested',
    title: 'Funding requested',
    value: 'PKR 30,820,000',
    subtext: 'Submitted applications',
    hasLink: false,
    icon: 'coins',
    color: 'purple',
  },

  // Row 2
  {
    id: 'funded-disbursed',
    title: 'Funded (disbursed)',
    value: 'PKR 4,300,000',
    subtext: 'Sandbox records',
    hasLink: false,
    icon: 'trending-up',
    color: 'emerald',
  },
  {
    id: 'company-capital',
    title: 'Company capital available',
    value: 'PKR 22,700,000',
    subtext: 'Unallocated pool',
    hasLink: false,
    icon: 'landmark',
    color: 'purple',
  },
  {
    id: 'investor-interest',
    title: 'Investor interest',
    value: '6',
    subtext: '2 offers awaiting approval',
    hasLink: true,
    icon: 'users',
    color: 'purple',
  },
  {
    id: 'active-deals',
    title: 'Active deals',
    value: '3',
    subtext: '5 deals total',
    hasLink: true,
    icon: 'briefcase',
    color: 'purple',
  },

  // Row 3
  {
    id: 'fees-collected',
    title: 'Fees collected',
    value: 'PKR 1,744,600',
    subtext: 'Verified payments',
    hasLink: false,
    icon: 'receipt',
    color: 'purple',
  },
  {
    id: 'distributions-due',
    title: 'Distributions due',
    value: 'PKR 540,000',
    subtext: 'Approved, not recorded',
    hasLink: true,
    icon: 'clock',
    color: 'purple',
  },
  {
    id: 'overdue-reports',
    title: 'Overdue reports',
    value: '1',
    subtext: 'DL-2026-004 Q3 verification',
    hasLink: true,
    icon: 'alert-triangle',
    color: 'amber',
  },
  {
    id: 'risk-alerts',
    title: 'Risk alerts',
    value: '4',
    subtext: '2 high',
    hasLink: false,
    icon: 'shield-alert',
    color: 'amber',
  },
];

export const STATUS_DISTRIBUTION = [
  { label: 'Intake', count: '5', percentage: '31%', color: '#683feb' },
  { label: 'In review', count: '3', percentage: '19%', color: '#8b5cf6' },
  { label: 'Offer & agree...', count: '2', percentage: '13%', color: '#c4b5fd' },
  { label: 'Funded & mo...', count: '3', percentage: '19%', color: '#0f172a' },
  { label: 'Closed / neg...', count: '3', percentage: '19%', color: '#e2e8f0' },
];

export const MONITORING_ALERTS = [
  {
    id: 'm1',
    title: 'Deal blocked',
    subtext: '6 blockers: Funding source has not been selected',
    severity: 'High',
    severityColor: 'red',
  },
  {
    id: 'm2',
    title: 'Disputed report',
    subtext: 'Mehmood Auto Parts: Q3 figures contested',
    severity: 'High',
    severityColor: 'red',
  },
  {
    id: 'm3',
    title: 'Possible duplicate',
    subtext: 'GWF-2026-0166 matches GWF-2026-0163',
    severity: 'Medium',
    severityColor: 'amber',
  },
  {
    id: 'm4',
    title: 'Overdue report',
    subtext: 'DL-2026-004 Q3 report awaiting verification for 38 days',
    severity: 'Medium',
    severityColor: 'amber',
  },
];

export const AWAITING_APPROVAL = [
  {
    id: 'a1',
    title: 'Investor offer IN-309',
    subtext: 'Hamza Sheikh · OP-03 · PKR 2,000,000',
    buttonText: 'Review',
  },
  {
    id: 'a2',
    title: 'Investor offer IN-312',
    subtext: 'Noor Capital · OP-05 · PKR 650,000',
    buttonText: 'Review',
  },
  {
    id: 'a3',
    title: 'Deal DL-2026-009',
    subtext: 'Rasta Logistics App · 6 blockers',
    buttonText: 'Open builder',
  },
];
