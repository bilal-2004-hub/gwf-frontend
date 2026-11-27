// Data for Categories Page

export const CATEGORIES_NAV_TABS = ['Startup', 'Freelancer', 'Small Business', 'Entrepreneur'];

export const CATEGORIES_DETAILED_DATA = [
  {
    id: 'startup',
    icon: 'rocket',
    title: 'Startup',
    subtitle:
      'For registered or soon-to-register startups with a working product or a clear prototype, a small team and a plan to reach paying customers.',
    fundingBand: 'PKR 500,000 to 5,000,000',
    typicalUses: [
      'Product development',
      'Hiring first key roles',
      'Customer acquisition',
      'Cloud and tooling costs',
    ],
    requiredDocuments: [
      'CNIC of founders',
      'Business registration (if available)',
      'Pitch deck',
      'Business plan',
      'Bank statements (6 months)',
    ],
    ctaText: 'Apply as Startup',
    // Team collaborating on a laptop — matches screenshot 2
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80',
    imagePosition: 'left',
  },
  {
    id: 'freelancer',
    icon: 'laptop',
    title: 'Freelancer',
    subtitle:
      'For freelance developers, designers, writers and consultants with a track record of client work who want to invest in equipment, skills or a small team.',
    fundingBand: 'PKR 50,000 to 1,000,000',
    typicalUses: [
      'Equipment and software',
      'Certifications',
      'Workspace costs',
      'Subcontracting support',
    ],
    requiredDocuments: [
      'CNIC',
      'Portfolio or client contracts',
      'Bank statements (6 months)',
      'Invoices or quotations',
    ],
    ctaText: 'Apply as Freelancer',
    // Person in hoodie working at desk with plant — matches screenshot 3
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=1000&q=80',
    imagePosition: 'right',
  },
  {
    id: 'small-business',
    icon: 'store',
    title: 'Small Business',
    subtitle:
      'For operating businesses with steady sales, such as boutiques, retail shops, food outlets and service providers that want to expand stock, space or capacity.',
    fundingBand: 'PKR 250,000 to 5,000,000',
    typicalUses: [
      'Inventory and stock',
      'Shop fit-out',
      'Equipment',
      'Working capital',
    ],
    requiredDocuments: [
      'CNIC',
      'Business registration',
      'Bank statements (12 months)',
      'Financial statements',
      'Tax records (if available)',
    ],
    ctaText: 'Apply as Small Business',
    // User-uploaded boutique store image
    image: '/small-business.jpg',
    imagePosition: 'left',
  },
  {
    id: 'entrepreneur',
    icon: 'lightbulb',
    title: 'Entrepreneur',
    subtitle:
      'For individuals launching a new venture or scaling an existing one, including workshops, manufacturing units and trading businesses with a clear plan for funds.',
    fundingBand: 'PKR 1,000,000 to 10,000,000',
    typicalUses: [
      'Machinery',
      'Raw materials',
      'Premises',
      'Distribution and logistics',
    ],
    requiredDocuments: [
      'CNIC',
      'Business plan',
      'Quotations for equipment',
      'Bank statements (12 months)',
      'Financial projections',
    ],
    ctaText: 'Apply as Entrepreneur',
    // Old craftsman / artisan with hammer — matches screenshot 4
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80',
    imagePosition: 'right',
  },
];
