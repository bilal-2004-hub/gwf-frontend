// Centralized mock data matching all screenshot contents and layouts

export const METRICS_DATA = [
  {
    icon: 'wallet',
    value: 'PKR 50K–10M',
    label: 'Funding range',
  },
  {
    icon: 'grid',
    value: '4',
    label: 'Applicant categories',
  },
  {
    icon: 'split',
    value: '2',
    label: 'Funding sources',
  },
  {
    icon: 'flow',
    value: '6 steps',
    label: 'Fully digital process',
  },
];

export const CATEGORY_TAGS = [
  'Freelance services',
  'Food and beverage',
  'Manufacturing',
  'Agriculture',
  'Education',
  'Health',
  'Logistics',
  'Fashion',
  'Retail',
  'Technology',
];

export const BUILDER_SECTORS = {
  applicantTypes: ['Startup', 'Freelancer', 'Small Business', 'Entrepreneur'],
  sectors: [
    'Retail',
    'Technology',
    'Freelance services',
    'Food and beverage',
    'Manufacturing',
    'Agriculture',
    'Education',
    'Health',
  ],
  fundingBands: ['Up to 250K', '250K to 1M', '1M to 5M', '5M to 10M'],
  details: {
    'Small Business': {
      title: 'Grow stock, space and staff with clear terms',
      desc: 'Operating shops, studios and service businesses. For operating businesses with steady sales, such as boutiques, retail shops, food outlets and service providers that want to expand stock, space or capacity.',
      badge: 'Small Business · Retail',
      typicalBand: 'PKR 250,000 to 5,000,000',
      tagFit: '250K to 1M fits this category',
      buttonText: 'Explore Small Business funding',
      bgImage: '/small-business.jpg',
    },
    Startup: {
      title: 'Scale your team, tech and runway without losing control',
      desc: 'Early and growth stage startups with demonstrated traction or validation. Seed capital and growth funding designed around sustainable, profit-aligned models rather than predatory equity dilution.',
      badge: 'Startup · Technology',
      typicalBand: 'PKR 1,000,000 to 10,000,000',
      tagFit: '1M to 5M fits this category',
      buttonText: 'Explore Startup funding',
      bgImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    },
    Freelancer: {
      title: 'Upgrade equipment, workstations and working capital',
      desc: 'Individual professionals, digital contractors, and independent creators with verified client billing history who need capital to execute larger contracts, upgrade gear, or expand client capacity.',
      badge: 'Freelancer · Freelance services',
      typicalBand: 'PKR 50,000 to 500,000',
      tagFit: 'Up to 250K fits this category',
      buttonText: 'Explore Freelancer funding',
      bgImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
    },
    Entrepreneur: {
      title: 'Turn proven concepts into thriving commercial enterprises',
      desc: 'Experienced operators and founders launching new initiatives or expanding into new domestic markets with clear path-to-profit and robust distribution channels.',
      badge: 'Entrepreneur · Manufacturing & Trade',
      typicalBand: 'PKR 500,000 to 5,000,000',
      tagFit: '1M to 5M fits this category',
      buttonText: 'Explore Entrepreneur funding',
      bgImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    },
  },
};

export const STEPS_APPLICANTS = [
  {
    step: 'STEP ONE',
    title: 'Register and verify',
    desc: 'Create an account and confirm your email and mobile with a one-time code.',
    cardType: 'otp',
  },
  {
    step: 'STEP TWO',
    title: 'Apply and upload',
    desc: 'Tell us about your business and upload the documents for your category.',
    cardType: 'docs',
  },
  {
    step: 'STEP THREE',
    title: 'Pay the disclosed fee',
    desc: 'See the exact fee, taxes and total before you pay. The fee is non-refundable.',
    cardType: 'fee',
  },
  {
    step: 'STEP FOUR',
    title: 'Review and due diligence',
    desc: 'Analysts verify documents and financials and may ask you for more information.',
    cardType: 'review',
  },
  {
    step: 'STEP FIVE',
    title: 'Offer and agreement',
    desc: 'Review the offer terms, accept or decline, then sign the agreement.',
    cardType: 'offer',
  },
  {
    step: 'STEP SIX',
    title: 'Funding and reporting',
    desc: 'Funds are disbursed in stages to a verified account. You report results each period.',
    cardType: 'disbursement',
  },
];

export const STEPS_INVESTORS = [
  {
    step: 'STEP ONE',
    title: 'Investor onboarding',
    desc: 'Complete identity verification (KYC), source of wealth confirmation, and risk acknowledgment.',
    cardType: 'otp',
  },
  {
    step: 'STEP TWO',
    title: 'Browse anonymised deals',
    desc: 'Explore pre-screened business opportunities that have completed thorough due diligence.',
    cardType: 'docs',
  },
  {
    step: 'STEP THREE',
    title: 'Pledge capital',
    desc: 'Select preferred deals matching your risk-reward profile and commit investment allocations.',
    cardType: 'fee',
  },
  {
    step: 'STEP FOUR',
    title: 'Agreement execution',
    desc: 'Sign legally binding profit-sharing agreements with transparent terms and schedules.',
    cardType: 'review',
  },
  {
    step: 'STEP FIVE',
    title: 'Secure disbursement',
    desc: 'Funds are transferred through regulated escrow and deployed according to milestones.',
    cardType: 'offer',
  },
  {
    step: 'STEP SIX',
    title: 'Monthly returns & reports',
    desc: 'Receive verified monthly financial reports and automated profit distributions in your portal.',
    cardType: 'disbursement',
  },
];

export const ILLUSTRATIVE_AMOUNTS = [
  { amount: 'PKR 50,000', fee: 'PKR 5,000' },
  { amount: 'PKR 100,000', fee: 'PKR 10,000' },
  { amount: 'PKR 500,000', fee: 'PKR 50,000' },
  { amount: 'PKR 1,000,000', fee: 'PKR 100,000' },
  { amount: 'PKR 5,000,000', fee: 'PKR 500,000' },
  { amount: 'PKR 10,000,000', fee: 'PKR 1,000,000' },
];

export const PROFIT_SHARE_STEPS = [
  { id: 'revenue', icon: 'trending-up', tag: 'TOTAL SALES', label: 'Revenue' },
  { id: 'expenses', icon: 'receipt', tag: 'MINUS', label: 'Operating expenses' },
  { id: 'taxes', icon: 'landmark', tag: 'MINUS', label: 'Taxes' },
  { id: 'netprofit', icon: 'calculator', tag: 'EQUALS', label: 'Net profit' },
  { id: 'reserves', icon: 'file-x', tag: 'MINUS', label: 'Reserves and prior losses' },
  { id: 'sharedbase', icon: 'check-circle-2', tag: 'SHARED BASE', label: 'Net distributable profit', active: true },
  { id: 'shares', icon: 'pie-chart', tag: 'PER AGREEMENT', label: 'Shares' },
];

export const INVESTOR_OPPORTUNITIES = [
  {
    id: 1,
    category: 'Retail',
    location: 'Lahore',
    badge: 'Due diligence complete',
    badgeType: 'complete',
    amount: 'PKR 1,500,000',
    purpose: 'Seasonal inventory and a second fitting room',
    dealStructure: 'Investor-funded, split set per deal',
    note: 'Sales are seasonal; reporting is monthly.',
    progress: 62,
    icon: 'store',
  },
  {
    id: 2,
    category: 'Technology',
    location: 'Karachi',
    badge: 'Due diligence in progress',
    badgeType: 'in-progress',
    amount: 'PKR 3,000,000',
    purpose: 'Two engineering hires and cloud costs',
    dealStructure: 'Investor-funded, two investors weighted',
    note: 'Early revenue; depends on contract renewals.',
    progress: 38,
    icon: 'laptop',
  },
  {
    id: 3,
    category: 'Manufacturing',
    location: 'Sialkot',
    badge: 'Due diligence complete',
    badgeType: 'complete',
    amount: 'PKR 6,500,000',
    purpose: 'Stitching machinery and raw material',
    dealStructure: 'Investor-funded, capital treatment: buyback',
    note: 'Export orders may vary with demand.',
    progress: 81,
    icon: 'factory',
  },
];

export const SAFEGUARDS = [
  {
    icon: 'user-check',
    title: 'KYC verification',
    desc: 'Every applicant and investor verifies identity. Investors also confirm source of funds and bank ownership.',
  },
  {
    icon: 'lock',
    title: 'Private, encrypted documents',
    desc: 'Uploads are stored privately and encrypted. Identity documents are never shown to investors.',
  },
  {
    icon: 'key',
    title: 'Role-based access and audit logs',
    desc: 'Staff see only what their role allows, and every approval or change is recorded with who and when.',
  },
  {
    icon: 'alert-triangle',
    title: 'Clear risk disclosure',
    desc: 'Investors read and acknowledge the risk disclosure before any opportunity is shared with them.',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    num: '01',
    total: '04',
    quote:
      '“I always knew which step my application was at and what the reviewer needed next. The fee was shown in full before I paid, so there were no surprises.”',
    author: 'Mahnoor S.',
    role: 'Boutique owner, Lahore',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 2,
    num: '02',
    total: '04',
    quote:
      '“As an investor, the anonymized diligence reports give me complete peace of mind. Every financial metric is rigorously checked before capital is committed.”',
    author: 'Tariq M.',
    role: 'Angel Investor, Karachi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 3,
    num: '03',
    total: '04',
    quote:
      '“We secured PKR 3M for software engineers and infrastructure. The profit share structure is fair and only triggers when we actually make a net profit.”',
    author: 'Hamza K.',
    role: 'SaaS Founder, Islamabad',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 4,
    num: '04',
    total: '04',
    quote:
      '“Our light manufacturing setup in Gujranwala expanded capacity by 40% thanks to staged disbursements and transparent terms with zero predatory traps.”',
    author: 'Bilal R.',
    role: 'Manufacturer, Gujranwala',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
  },
];

export const FAQS_DATA = [
  {
    q: 'Who can apply?',
    a: 'Startups, freelancers, small businesses and entrepreneurs operating in Pakistan can apply for PKR 50,000 to PKR 10,000,000. You need a valid CNIC (or NICOP or passport where applicable) and the documents listed for your category and funding amount.',
  },
  {
    q: 'What is the application fee?',
    a: 'The application fee covers administrative diligence, document verification, and credit risk assessment. It is calculated as a transparent percentage (up to 10%) of the requested funding amount and shown clearly prior to submission.',
  },
  {
    q: 'Is the fee refundable?',
    a: 'The application fee is strictly non-refundable once our due diligence team initiates review. If duplicate payments occur due to banking errors, the excess payment is returned promptly.',
  },
  {
    q: 'How is profit share calculated?',
    a: 'Profit sharing is strictly calculated on verified net distributable profit—never on gross revenue or top-line sales. If net profit is zero or negative during a period, no profit share is payable for that period.',
  },
  {
    q: 'Is funding guaranteed?',
    a: 'Funding is never guaranteed. Every application goes through comprehensive compliance, financial assessment, and human underwriting by experienced analysts.',
  },
  {
    q: 'Who funds the deals?',
    a: 'Deals are funded either directly through GWF capital or through registered, verified high-net-worth investors and institutional syndicates participating on the platform.',
  },
  {
    q: 'How do investors join?',
    a: 'Investors complete an institutional onboarding workflow including KYC identity checks, source of funds verification, and digital risk disclosure acknowledgments before gaining access to anonymized deal books.',
  },
  {
    q: 'How is my data protected?',
    a: 'All data is secured using end-to-end encryption in transit and at rest. Confidential business documents and personal identity proofs are strictly kept private and never exposed to prospective investors.',
  },
];

export const ARTICLES_DATA = [
  {
    id: '01',
    category: 'GUIDES',
    title: 'Preparing your first funding application',
    desc: 'What reviewers look for, which documents to gather by category, and how to describe your use of funds so your request is easy to assess.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '02',
    category: 'GUIDES',
    title: 'Understanding net distributable profit',
    desc: 'Why profit share is calculated on what is actually left after expenses, taxes, reserves and prior losses, and never on sales.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '03',
    category: 'INVESTORS',
    title: 'How investor verification works',
    desc: 'Identity, source of funds, bank ownership and a risk acknowledgement. Here is what to expect before opportunities are shared with you.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
  },
];
