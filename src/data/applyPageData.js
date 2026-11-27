// Data model for Apply Page

export const ELIGIBILITY_CRITERIA = [
  'You are 18 or older with a valid CNIC, or a NICOP or passport where applicable.',
  'Your business or freelance practice operates in Pakistan.',
  'You need between PKR 50,000 and PKR 10,000,000 for a clear business purpose.',
  'You can share bank statements and the documents listed for your category.',
  'You can report business performance each period if funded.',
  'You understand funding is subject to review and approval and is not guaranteed.',
];

export const APPLICANT_CATEGORY_CARDS = [
  {
    id: 'startup',
    icon: 'rocket',
    title: 'Startup',
    description: 'Early teams turning a product into a business.',
    typicalBand: 'PKR 500,000 to 5,000,000',
  },
  {
    id: 'freelancer',
    icon: 'laptop',
    title: 'Freelancer',
    description: 'Independent professionals growing their practice.',
    typicalBand: 'PKR 50,000 to 1,000,000',
  },
  {
    id: 'small-business',
    icon: 'store',
    title: 'Small Business',
    description: 'Operating shops, studios and service businesses.',
    typicalBand: 'PKR 250,000 to 5,000,000',
  },
  {
    id: 'entrepreneur',
    icon: 'lightbulb',
    title: 'Entrepreneur',
    description: 'Founders launching or scaling a venture.',
    typicalBand: 'PKR 1,000,000 to 10,000,000',
  },
];

export const DOCUMENT_CHECKLIST_TABLE = [
  {
    document: 'CNIC, NICOP or passport',
    startup: 'Required',
    freelancer: 'Required',
    smallBusiness: 'Required',
    entrepreneur: 'Required',
  },
  {
    document: 'Bank statements',
    startup: 'Required',
    freelancer: 'Required',
    smallBusiness: 'Required',
    entrepreneur: 'Required',
  },
  {
    document: 'Business registration',
    startup: 'If available',
    freelancer: 'Not needed',
    smallBusiness: 'Required',
    entrepreneur: 'If available',
  },
  {
    document: 'Invoices or quotations',
    startup: 'If available',
    freelancer: 'If available',
    smallBusiness: 'If available',
    entrepreneur: 'If available',
  },
  {
    document: 'Financial statements',
    startup: 'Not needed',
    freelancer: 'Not needed',
    smallBusiness: 'Required',
    entrepreneur: 'Not needed',
  },
  {
    document: 'Tax records',
    startup: 'If available',
    freelancer: 'If available',
    smallBusiness: 'If available',
    entrepreneur: 'If available',
  },
  {
    document: 'Business plan',
    startup: 'Required',
    freelancer: 'Not needed',
    smallBusiness: 'Not needed',
    entrepreneur: 'Required',
  },
  {
    document: 'Pitch deck',
    startup: 'Required',
    freelancer: 'If available',
    smallBusiness: 'If available',
    entrepreneur: 'If available',
  },
  {
    document: 'Portfolio or contracts',
    startup: 'Not needed',
    freelancer: 'Required',
    smallBusiness: 'Not needed',
    entrepreneur: 'Not needed',
  },
  {
    document: 'Other supporting documents',
    startup: 'If available',
    freelancer: 'If available',
    smallBusiness: 'If available',
    entrepreneur: 'If available',
  },
];

export const FEE_BULLETS = [
  'The fee is a percentage of the amount you request, up to a maximum of 10%.',
  'The rate can vary by funding category and is shown before you pay.',
  'You see the fee amount, any taxes or charges and the total payable.',
  'The fee is non-refundable, including if your application is declined or withdrawn.',
  'Payment errors, duplicate charges and billing mistakes are corrected through a controlled reversal.',
];
