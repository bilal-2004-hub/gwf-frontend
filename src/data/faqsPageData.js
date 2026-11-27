// ─── FAQs Page Data ───────────────────────────────────────────────

export const FAQ_CATEGORIES = [
  { id: 'all',           label: 'All' },
  { id: 'applicants',   label: 'Applicants' },
  { id: 'investors',    label: 'Investors' },
  { id: 'fees',         label: 'Fees' },
  { id: 'profit-sharing', label: 'Profit sharing' },
  { id: 'security',     label: 'Security' },
];

export const FAQ_GROUPS = [
  {
    id: 'applicants',
    label: 'Applicants',
    questions: [
      {
        id: 'a1',
        question: 'Who can apply?',
        answer:
          'You must be 18 or older with a valid CNIC, or a NICOP or passport where applicable. Your business or freelance practice must operate in Pakistan, and you must need between PKR 50,000 and PKR 10,000,000 for a clear business purpose. You must also be able to share bank statements and report business performance each period if funded.',
      },
      {
        id: 'a2',
        question: 'Is funding guaranteed?',
        answer:
          'No. Funding is subject to review and approval. Every application is assessed by our team and all decisions are made by people, not automated systems. Submitting an application and paying the fee does not guarantee approval or disbursement of funds.',
      },
      {
        id: 'a3',
        question: 'What documents do I need?',
        answer:
          'The required documents depend on your applicant category — Startup, Freelancer, Small Business or Entrepreneur. Each category has its own checklist. Common documents include your CNIC, bank statements and a business plan or pitch deck. See the Categories page for the full list per category.',
      },
      {
        id: 'a4',
        question: 'Can I edit my application after submitting it?',
        answer:
          'You may update your application before it enters the review stage. Once your application is under review, edits are not permitted. If you need to correct something after submission, contact our support team as soon as possible.',
      },
      {
        id: 'a5',
        question: 'Does accepting an offer mean funds are released?',
        answer:
          'No. Accepting an offer starts the agreement and compliance process. Funds are disbursed only after the signed agreement is in place and compliance checks are completed. This process takes additional time after the offer is accepted.',
      },
    ],
  },
  {
    id: 'investors',
    label: 'Investors',
    questions: [
      {
        id: 'i1',
        question: 'Who funds the deals?',
        answer:
          'Deals are funded either by GWF from its own capital or by registered, verified investors who choose to fund opportunities shared with them. Each deal specifies the funding source and profit-sharing terms in the signed agreement.',
      },
      {
        id: 'i2',
        question: 'How do investors join?',
        answer:
          'Investors register through the platform, complete identity verification and provide the required documentation. Once verified, investors can view anonymised funding opportunities and express interest. GWF staff approve and formalise each match.',
      },
      {
        id: 'i3',
        question: 'Does expressing interest commit me as an investor?',
        answer:
          'No. Expressing interest is not a binding commitment. A deal is only formalised after both parties review and sign the agreement. You are not obligated to proceed until the agreement is signed.',
      },
    ],
  },
  {
    id: 'fees',
    label: 'Fees',
    questions: [
      {
        id: 'f1',
        question: 'What is the application fee?',
        answer:
          'The application fee varies by category and funding band. The fee is disclosed in full before you submit your application so you know exactly what you are paying. Sample fee amounts are shown on the Apply page.',
      },
      {
        id: 'f2',
        question: 'Is the fee refundable?',
        answer:
          'The application fee is non-refundable. It covers the cost of reviewing your application, running due diligence and preparing documentation, regardless of whether funding is approved.',
      },
      {
        id: 'f3',
        question: 'Are there investor fees?',
        answer:
          'Investor fees, if any, are disclosed during the registration and verification process. Any applicable fees are shown before you commit to anything. There are no hidden charges.',
      },
    ],
  },
  {
    id: 'profit-sharing',
    label: 'Profit sharing',
    questions: [
      {
        id: 'p1',
        question: 'How is profit share calculated?',
        answer:
          'Profit share is calculated from the verified net distributable profit reported each period. The exact percentages for GWF, the investor (where applicable) and the business are set in the signed agreement for each deal. Profit is never taken from revenue or sales.',
      },
      {
        id: 'p2',
        question: 'What happens if a business makes no profit in a period?',
        answer:
          'If a business reports no net distributable profit in a period, no profit share is due for that period. Profit sharing applies only when there is verified net profit. The business must still report as required under the agreement.',
      },
      {
        id: 'p3',
        question: 'What happens to the original capital?',
        answer:
          'The original capital is not returned as a repayment in the traditional sense. The terms covering the capital — including exit, duration and what happens at the end of the agreement — are set out in the signed deal agreement for each funding.',
      },
    ],
  },
  {
    id: 'security',
    label: 'Security',
    questions: [
      {
        id: 's1',
        question: 'How is my data protected?',
        answer:
          'Your data is stored securely and access is logged. Documents you upload are only accessible to authorised GWF staff involved in your review. We do not share your personal data with third parties without your consent, except where required by law.',
      },
      {
        id: 's2',
        question: 'Who can see my CNIC and bank statements?',
        answer:
          'Only authorised GWF review staff can access your CNIC and bank statements. Your identity and financial documents are kept private throughout the process. Investors see anonymised opportunity summaries and do not have access to your personal documents.',
      },
    ],
  },
];
