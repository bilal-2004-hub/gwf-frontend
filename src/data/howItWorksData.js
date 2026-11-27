// Data specific to How It Works page

export const APPLICANT_JOURNEY_STEPS = [
  {
    num: 1,
    title: 'Register and verify',
    desc: 'Create an account and confirm your email and mobile with a one-time code.',
  },
  {
    num: 2,
    title: 'Apply and upload',
    desc: 'Tell us about your business and upload the documents for your category.',
  },
  {
    num: 3,
    title: 'Pay the disclosed fee',
    desc: 'See the exact fee, taxes and total before you pay. The fee is non-refundable.',
  },
  {
    num: 4,
    title: 'Review and due diligence',
    desc: 'Analysts verify documents and financials and may ask you for more information.',
  },
  {
    num: 5,
    title: 'Offer and agreement',
    desc: 'Review the offer terms, accept or decline, then sign the agreement.',
  },
  {
    num: 6,
    title: 'Funding and reporting',
    desc: 'Funds are disbursed in stages to a verified account. You report results each period.',
  },
];

export const INVESTOR_JOURNEY_STEPS = [
  {
    num: 1,
    title: 'Register and KYC',
    desc: 'Verify identity, source of funds and bank account ownership.',
  },
  {
    num: 2,
    title: 'Set preferences',
    desc: 'Choose sectors, funding size, risk appetite and preferred duration.',
  },
  {
    num: 3,
    title: 'View permitted opportunities',
    desc: 'See reviewed opportunities with applicant identity kept private.',
  },
  {
    num: 4,
    title: 'Express interest or make an offer',
    desc: 'Neither step binds you or the applicant. Offers go to admin review.',
  },
  {
    num: 5,
    title: 'Admin-approved deal and statements',
    desc: 'After a signed agreement, track your deal and download statements.',
  },
];

export const APPLICANT_DOCUMENTS = [
  'CNIC, NICOP or passport',
  'Bank statements',
  'Business registration',
  'Invoices or quotations',
  'Financial statements',
  'Business plan or pitch deck',
];

export const INVESTOR_DOCUMENTS = [
  'CNIC, NICOP or passport',
  'Proof of address',
  'Source-of-funds declaration',
  'Bank account ownership proof',
  'Entity documents (if applicable)',
  'Beneficial ownership (if required)',
];

export const APPLICANT_TIMELINE = [
  {
    status: 'Submitted and Fee Paid',
    detail: 'Application complete and fee confirmed',
    time: 'Day 0',
  },
  {
    status: 'Under Initial Review',
    detail: 'Analyst checks documents and eligibility',
    time: 'Typically 3 to 5 working days',
  },
  {
    status: 'Due Diligence',
    detail: 'Financials verified, questions may be asked',
    time: 'Typically 1 to 2 weeks',
  },
  {
    status: 'Offer Sent',
    detail: 'Terms, funding source and capital treatment',
    time: 'After approval',
  },
  {
    status: 'Agreement Signed and Compliance Cleared',
    detail: 'Required before any disbursement',
    time: 'After acceptance',
  },
];

export const INVESTOR_TIMELINE = [
  {
    status: 'Registered',
    detail: 'Account created and contacts verified',
    time: 'Day 0',
  },
  {
    status: 'Under Verification',
    detail: 'Identity, funds and bank checks',
    time: 'Typically 2 to 4 working days',
  },
  {
    status: 'Verified',
    detail: 'Opportunities can now be shared with you',
    time: 'After checks',
  },
  {
    status: 'Offer under admin review',
    detail: 'Your offer is reviewed before the applicant sees it',
    time: 'Per opportunity',
  },
  {
    status: 'Agreement Signed',
    detail: 'Capital is only accepted after signing',
    time: 'After approval',
  },
];
