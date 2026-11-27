// Data for Fee & Refund Policy Page

export const LEGAL_TABS = [
  { id: 'privacy', label: 'Privacy Policy', path: '/#privacy' },
  { id: 'terms', label: 'Terms of Use', path: '/#terms' },
  { id: 'fee-policy', label: 'Fee & Refund Policy', path: '/fee-policy', active: true },
  { id: 'risk-disclosure', label: 'Risk Disclosure', path: '/risk-disclosure' },
  { id: 'complaints', label: 'Complaints & Grievance Policy', path: '/#complaints' },
  { id: 'regulatory', label: 'Regulatory Disclosures', path: '/#regulatory' },
];

export const FEE_POLICY_SECTIONS = [
  {
    num: 1,
    id: 'applicant-application-fee',
    title: 'Applicant application fee',
    content:
      'The application fee is a percentage of the requested amount, up to a maximum of 10%. The rate may vary by funding category. Before payment you see the rate, fee amount, applicable taxes or charges and the total payable.',
  },
  {
    num: 2,
    id: 'non-refundable',
    title: 'Non-refundable',
    content:
      'The application fee is non-refundable. It is not refunded because an application is declined or withdrawn.',
  },
  {
    num: 3,
    id: 'controlled-reversals',
    title: 'Controlled reversals',
    content:
      'Payment gateway errors, duplicate captures, legally required refunds and billing errors caused by GWF are corrected through a controlled reversal process reviewed by the finance team.',
  },
  {
    num: 4,
    id: 'investor-fees',
    title: 'Investor fees',
    content:
      'Investor-side fees are not active. Any future fee will be disclosed in full before it is charged.',
  },
  {
    num: 5,
    id: 'other-charges',
    title: 'Other charges',
    content:
      'Any other charge, such as gateway, documentation or legal charges, will be separately named and disclosed. There are no hidden charges.',
  },
];
