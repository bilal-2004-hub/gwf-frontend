// Data for Invest Page

export const INVESTOR_ELIGIBILITY = [
  'Individuals aged 18 or older with a valid CNIC, NICOP or passport.',
  'Registered entities with authorised signatories and beneficial ownership details.',
  'A bank account in your own name or your entity’s name.',
  'Capital you can afford to have at risk for the duration of a deal.',
  'Willingness to complete verification and acknowledge the risk disclosure.',
];

export const FIVE_VERIFICATION_STEPS = [
  {
    step: '01',
    icon: 'fingerprint',
    title: 'Identity',
    description: 'CNIC, NICOP or passport, contact details and address. Entities add registration and beneficial ownership.',
  },
  {
    step: '02',
    icon: 'dollar',
    title: 'Source of funds',
    description: 'Declare where the capital you will commit comes from, with supporting documents if requested.',
  },
  {
    step: '03',
    icon: 'bank',
    title: 'Bank ownership',
    description: 'Confirm the bank account is in your own name or your approved entity’s name.',
  },
  {
    step: '04',
    icon: 'alert',
    title: 'Risk acknowledgement',
    description: 'Read the full risk disclosure and confirm you understand it before anything is shared.',
  },
  {
    step: '05',
    icon: 'survey',
    title: 'Suitability',
    description: 'A short questionnaire about your experience, capacity for loss and investment horizon.',
  },
];

export const HOW_OPPORTUNITIES_SHARED = [
  {
    icon: 'file-text',
    title: 'Reviewed first',
    description: 'Only applications that pass initial review and due diligence are shared, each with a risk rating and note.',
  },
  {
    icon: 'eye-off',
    title: 'Identity kept private',
    description: 'You see sector, city, amount, use of funds and deal structure. Names and identity documents are never shown.',
  },
  {
    icon: 'shield-check',
    title: 'Documents on request',
    description: 'Deal documents unlock only after GWF approves your access request. Expressing interest does not bind anyone.',
  },
];

export const RISK_DISCLOSURE_BULLETS = [
  'You may lose some or all of the capital you commit, depending on the agreed capital treatment.',
  'Profit share is calculated only on verified net distributable profit. There may be periods with no distribution.',
  'Commitments are usually for a fixed duration and may not be redeemable early.',
  'Any forecast or example is an estimate, not a promise.',
];
