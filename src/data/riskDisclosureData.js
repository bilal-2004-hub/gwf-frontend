// Data for Risk Disclosure Page

export const LEGAL_TABS = [
  { id: 'privacy', label: 'Privacy Policy', path: '/#privacy' },
  { id: 'terms', label: 'Terms of Use', path: '/#terms' },
  { id: 'fee-policy', label: 'Fee & Refund Policy', path: '/fee-policy' },
  { id: 'risk-disclosure', label: 'Risk Disclosure', path: '/risk-disclosure', active: true },
  { id: 'complaints', label: 'Complaints & Grievance Policy', path: '/#complaints' },
  { id: 'regulatory', label: 'Regulatory Disclosures', path: '/#regulatory' },
];

export const RISK_DISCLOSURE_SECTIONS = [
  {
    num: 1,
    id: 'capital-risk',
    title: 'Capital risk',
    content:
      'Businesses can underperform or fail. Depending on the agreed capital treatment, you may lose some or all of the capital you commit.',
  },
  {
    num: 2,
    id: 'no-guaranteed-profit',
    title: 'No guaranteed profit',
    content:
      'Profit share is calculated only on verified net distributable profit. If there is no such profit in a period, there may be no distribution for that period.',
  },
  {
    num: 3,
    id: 'liquidity',
    title: 'Liquidity',
    content:
      'Commitments are usually for a fixed duration and may not be transferable or redeemable early.',
  },
  {
    num: 4,
    id: 'estimates',
    title: 'Estimates',
    content:
      'Any forecast or example shown on the platform is an estimate, not a promise.',
  },
  {
    num: 5,
    id: 'concentration',
    title: 'Concentration',
    content:
      'Committing a large share of your capital to a single business increases risk.',
  },
];
