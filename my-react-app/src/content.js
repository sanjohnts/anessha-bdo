// ─────────────────────────────────────────────────────────────
// All the text on the website lives in this file.
// Edit it, save, and the page updates.
//
// Anything marked TODO is a placeholder. Replace it with your
// real details before the site goes live.
//
// Section titles are written as [normal part, bold part],
// e.g. ['How I', 'Help'] shows as "How I **Help**".
//
// e-Mithram details below come from emitram.com and the e-Mithram
// franchise brochure (December 2026).
// ─────────────────────────────────────────────────────────────

const name = 'e-Mithram'

export const profile = {
  name: 'Aneesha Anilkumar',
  firstName: 'Aneesha', // used in greetings, e.g. "Hi Aneesha"
  role: 'Business Development Manager',
  company: name,
  location: 'Kadavanthra, Kochi',

  // Photo in the /public folder. Set to '' to show initials instead.
  photo: '/aneesha.jpg',

  headline: 'Start your own',
  headlineAccent: `${name} centre`,
  headlineTail: 'in your hometown',
  // Malayalam line from the e-Mithram brochure:
  // "You too can start a business in your hometown, at the lowest investment."
  taglineMl: 'നിങ്ങൾക്കും തുടങ്ങാം നാട്ടിൽ ഒരു ബിസിനസ്, അതും ഏറ്റവും കുറഞ്ഞ മുതൽമുടക്കിൽ',
  intro: `I’m Aneesha Anilkumar, Business Development Manager at ${name}. Start a business with minimal investment, and I’ll guide you from the first call to opening day.`,

  award: 'Franchise Kerala Award winner',
}

// The franchise brochure ("Brochure V3-2.pdf", with Aneesha's number on every page).
export const brochure = {
  url: '/e-mithram-brochure.pdf',
  fileName: 'e-Mithram-Franchise-Brochure.pdf',
  cover: '/brochure-cover.jpg',
  size: '3.6 MB',
  title: `The ${name} Franchise Brochure`,
  text: 'Services, training and support, the IRCTC agency, awards, and how to join, all in one place.',
  note: 'Malayalam · 13 pages · PDF',
}

export const contact = {
  phone: '+91 95392 71222',
  whatsapp: '919539271222', // digits only, with country code
  whatsappGreeting: `Hi Aneesha, I’m interested in starting an ${name} centre.`,
  email: '', // optional: add your email to show it on the site
  linkedin: '', // optional: add your LinkedIn profile link to show it on the site
}

export const company = {
  name,
  centres: '2940+',
  summary: `${name} is a network of more than 2,940 customer service centres, supported by Kerala Startup Mission and the Government of India. In the past 10 years, ${name} has nurtured more than 2,940 successful entrepreneurs.`,
  office: [`${name} Head Office`, 'Kadavanthra', 'Kochi 682020'],
  // Office phone numbers and email are left off on purpose, so enquiries come to Aneesha.
  phones: [],
  email: '',
  website: 'https://emitram.com',
  youtube: 'https://www.youtube.com/@emithram.csc',
  certifications: 'https://emitram.com/certifications',
}

export const about = {
  kicker: 'Meet your franchise guide',
  title: ['Hello, I’m', 'Aneesha'],
  // TODO (optional): adjust these in your own words.
  paragraphs: [
    `I’m the person you talk to when you’re thinking about opening an ${name} centre. I explain how the franchise works, help you choose the right location, take you through the paperwork, and stay in touch after you open.`,
    'You don’t need to know where to begin. That’s my job.',
  ],
  companyTitle: `Why ${name}`,
  checklist: [
    'Statewide franchise network',
    'Exclusive training',
    'Proven success across Kerala',
    'Continuous quality improvement',
    'Quick backend support',
    'Customer-centric approach',
  ],
}

// icon options: store, monitor, clock, users, award, report
export const statsSection = {
  title: [name, 'at a Glance'],
  sub: 'Expanding entrepreneurship across Kerala, one centre at a time.',
}
export const stats = [
  { icon: 'store', value: company.centres, label: 'Franchises across Kerala' },
  { icon: 'monitor', value: '300+', label: 'Online services' },
  { icon: 'clock', value: '10+', label: 'Years of experience' },
  { icon: 'report', label: 'Backend support' },
  { icon: 'users', label: 'Community support' },
  { icon: 'award', label: 'Licensing & training' },
]

export const helpSection = {
  title: ['How I', 'Help'],
  sub: 'You bring the drive to run your own business. I’ll help with the rest.',
}

// icon options: target, pin, report, presentation, users, trending, award, store
export const help = [
  {
    icon: 'target',
    title: 'Franchise guidance',
    text: `A clear, honest picture of how an ${name} franchise works and what it takes to run one.`,
  },
  {
    icon: 'pin',
    title: 'Choosing your location',
    text: 'Finding a spot in your area where people need digital services and can easily reach you.',
  },
  {
    icon: 'report',
    title: 'Paperwork & onboarding',
    text: 'Help with approval, documents and setup, so you can open without delays.',
  },
  {
    icon: 'presentation',
    title: 'Licensing & training',
    text: `Getting you licensed and through ${name}’s training, so you’re confident from day one.`,
  },
  {
    icon: 'users',
    title: 'Backend support',
    text: 'A team behind you after launch, and a direct contact when you need a quick answer.',
  },
  {
    icon: 'trending',
    title: 'Growing your centre',
    text: 'Ideas to bring in more customers and add services as your centre grows.',
  },
]

export const cta = {
  text: `Become a part of ${name} Janasevana Kendram right now`,
  button: 'Get franchise',
}

export const servicesSection = {
  title: ['Services Your Centre', 'Can Offer'],
  sub: 'Government and private services under one roof. You get the training and backend support to offer them all.',
  govTitle: 'Government services include',
}

// icon options: landmark, card, heart, smartphone, report, send, book, megaphone, code, package
export const serviceCategories = [
  { icon: 'landmark', label: 'Govt services' },
  { icon: 'card', label: 'Banking services' },
  { icon: 'heart', label: 'Matrimonial' },
  { icon: 'smartphone', label: 'Recharge & bill payment' },
  { icon: 'report', label: 'Tax services' },
  { icon: 'send', label: 'Travel services' },
  { icon: 'book', label: 'Education services' },
  { icon: 'megaphone', label: 'Marketing services' },
  { icon: 'code', label: 'Web/app development' },
  { icon: 'package', label: 'Courier services' },
]

export const govServices = [
  'E-District',
  'K-Smart',
  'Aadhaar',
  'Ration Card',
  'Passport',
  'Election ID',
  'Thuna Portal',
  'PM Welfare Schemes',
  'Legal Services',
  'Kerala MVD Services',
  'PAN Card',
  'FSSAI',
  'Encumbrance Certificate',
  'Jeevan Pramaan',
  'PM Kisan',
  'Sabarimala Booking',
  'Ayushman Bharat',
  'mParivahan',
  'E-Health',
  'Kerala State Lottery',
  'E-Procurement',
  'Revenue Department',
  'Disaster Management',
  'Pensions',
  'Driving Licence',
]

// The four steps match the process on emitram.com.
export const processSection = {
  title: ['How It', 'Works'],
  sub: 'Four steps from your first call to your own centre.',
}
export const process = [
  { icon: 'phone', title: 'Request a call', text: 'Call or WhatsApp me. We’ll check you have the basics in place.' },
  { icon: 'check', title: 'Approval & payment', text: 'Pay the franchise fee and sign the franchise agreement.' },
  {
    icon: 'award',
    title: 'Licensing & training',
    text: `Complete ${name}’s full training, get your portal activated, and apply for your local body licence.`,
  },
  { icon: 'store', title: 'Franchise opening', text: 'Open your centre with full backend support, and me on call when you need help.' },
]

// From the brochure: what you need before you start.
// icon options: presentation, monitor, wifi, printer, shield, store
export const requirements = {
  title: 'What you need to start',
  items: [
    { icon: 'presentation', label: 'Computer knowledge' },
    { icon: 'monitor', label: 'A computer' },
    { icon: 'wifi', label: 'Internet connection' },
    { icon: 'printer', label: 'Printer / scanner' },
    { icon: 'shield', label: 'Licence', note: `Company licence from ${name}` },
    { icon: 'store', label: 'Office room', note: 'Optional' },
  ],
}

// From the brochure: training and support.
export const trainingSection = {
  title: ['Training &', 'Support'],
  text: `A fully equipped backend support team is what sets ${name} apart. Even while a customer is sitting in front of you, the support team clears your doubts as quickly as possible. A free mobile app you can use 24 hours a day, plus recorded training, comes with every franchise.`,
  pills: [
    'Individual training for every person',
    'Backend support team',
    'Free mobile app',
    'Free lifetime training & support',
  ],
  app: {
    kicker: 'Free app',
    name: 'e-Service Training Academy',
    title: 'What’s in the app?',
    features: [
      'Training modules for customer service points',
      'Step-by-step guides for government and non-government services',
      'Real-life case studies and practical scenarios',
      'Mock tests and certification',
      'Access to expert mentorship',
    ],
    stores: ['Google Play', 'App Store'],
  },
}

// From the brochure: IRCTC authorised agency.
export const irctc = {
  title: 'Become an IRCTC authorised ticket agent',
  text: `With an ${name} franchise you can work as an IRCTC authorised ticket booking agency, with no ticket limit. Booking train tickets for others without authorisation is an offence, and ${name} helps you get authorised.`,
  benefits: ['Unlimited ticket booking', 'Authorised by Indian Railways', 'Good commission for franchisees', 'No legal hurdles'],
}

// From the brochure: third-party partner services.
export const partnersSection = { title: 'Partner services' }
export const partners = [
  {
    icon: 'card',
    title: 'Money transfer',
    items: [
      'SBI',
      'HDFC Bank',
      'ICICI Bank',
      'Axis Bank',
      'Kotak Mahindra',
      'Federal Bank',
      'South Indian Bank',
      'Canara Bank',
      'Union Bank',
      'Punjab National Bank',
      'Bank of Baroda',
      'Bank of India',
      'Indian Bank',
      'IDBI Bank',
      'YES Bank',
    ],
  },
  {
    icon: 'smartphone',
    title: 'Recharge',
    items: ['Jio', 'Airtel', 'Vi', 'BSNL', 'Airtel Digital TV', 'Tata Play', 'Dish TV', 'd2h', 'Sun Direct'],
  },
  {
    icon: 'shield',
    title: 'Insurance',
    items: [
      'New India Assurance',
      'National Insurance',
      'Oriental Insurance',
      'United India Insurance',
      'HDFC ERGO',
      'IFFCO-Tokio',
      'Reliance General',
      'Shriram General',
      'Magma HDI',
    ],
  },
  {
    icon: 'report',
    title: 'More services',
    items: ['Mini ATM', 'AePS', 'GST', 'National Pension Scheme', 'FSSAI licence', 'ISO certification', 'Digital signature', 'Trademark'],
  },
]

// From the brochure: awards and government recognition.
export const recognitionSection = {
  title: ['Awards &', 'Recognition'],
  certificationsTitle: 'Certifications',
  certificationsButton: 'View all certifications', // opens company.certifications
  sub: `${name} and its founder, Dr. Santhosh Thottathil John, have been recognised across Kerala.`,
}
export const awards = [
  { title: 'Franchise Kerala Award', by: 'Malayali Media Brand Awards' },
  { title: 'Brand Story Award', by: 'Presented by Minister Roshy Augustine to founder Dr. Santhosh John' },
  { title: 'Business Insight Award', by: 'Presented by Dr. Thomas Isaac' },
  { title: 'Kamalpatra Award 2021', by: 'Best business person, JCI Zone 19: Santhosh Thottathil John' },
]
// The four certifications shown on emitram.com/certifications.
// Images are in the /public folder. Leave `image` out to show an icon instead.
export const certificates = [
  {
    title: 'Certificate of Recognition',
    text: 'DPIIT, Government of India: recognised startup under Startup India (2020)',
    image: '/cert-dpiit.jpg',
  },
  {
    title: 'Kerala Startup Mission',
    text: 'Registered startup: Mithram Digital Hub Pvt Ltd (2020)',
    image: '/cert-ksum.jpg',
  },
  {
    title: 'Certificate of Incorporation',
    text: 'Ministry of Corporate Affairs: Mithram Digital Hub Pvt Ltd, a private limited company',
    image: '/cert-incorporation.jpg',
  },
  {
    title: 'GST Registration',
    text: 'Government of India: GST registration certificate (Form GST REG-06)',
    image: '/cert-gst.jpg',
  },
]

// Testimonials as published on emitram.com.
export const storiesSection = {
  title: ['Real Stories From', 'Franchise Owners'],
  sub: `How ${name} partners across Kerala have built stable incomes while serving their communities.`,
}
export const stories = [
  {
    quote: `Becoming an ${name} CSP changed my life. I not only earn a stable income but also help people in my community access essential services easily.`,
    name: 'Gopinath',
    place: 'Kannur',
  },
  {
    quote: `Joining ${name} gave me purpose. I now run a successful service center in my village and I’m proud to serve my community.`,
    name: 'Radhika',
    place: 'Thrissur',
  },
  {
    quote: 'I was unemployed before this opportunity. Now I feel financially independent and respected in my area.',
    name: 'George',
    place: 'Palakkad',
  },
]

export const faqSection = {
  title: ['Frequently Asked', 'Questions'],
  sub: 'Something else on your mind? Ask me on WhatsApp.',
}
export const faqs = [
  {
    q: 'What services can my centre offer?',
    a: 'More than 300 online services. That includes government services such as Aadhaar, PAN card, passport, ration card, E-District certificates, PM Kisan and mParivahan, plus banking, recharge and bill payments, tax services, travel booking, education, courier and more.',
  },
  {
    q: 'What do I need to start?',
    a: `Basic computer knowledge, a computer, an internet connection and a printer/scanner. You also need a licence: ${name} provides the company licence, and you apply to your local body. An office room helps, but it isn’t mandatory.`,
  },
  {
    q: 'Do I need experience to run a centre?',
    a: `No. Every franchisee gets individual training before opening, free lifetime training and support, the free e-Service Training Academy app, and ${name}’s backend support team.`,
  },
  {
    q: 'How do I get started?',
    a: `Once the basics are in place, you pay the franchise fee and sign the franchise agreement. Then you complete ${name}’s training, your official portal is activated, and you apply for your local body licence. After that, you open with full backend support.`,
  },
  {
    q: 'Can my centre book train tickets?',
    a: `Yes. With ${name} you can become an IRCTC authorised ticket booking agency, with no ticket limit and a good commission.`,
  },
  {
    q: 'How much investment is needed?',
    a: `${name} is a business you can start with minimal investment. The exact amount depends on your location and setup, so call or WhatsApp me and I’ll explain it for your area.`,
  },
  {
    q: `Where is ${name} based?`,
    a: `The ${name} head office is in Kadavanthra, Kochi 682020. ${name} centres are spread all over Kerala.`,
  },
]

export const experienceSection = {
  title: ['My', 'Experience'],
}

// TODO (optional): add a start date as `period` (e.g. '2024 – Present') and any
// earlier roles below the current one. Most recent role first.
export const experience = [
  {
    period: '',
    title: 'Business Development Manager',
    company: `${name} Head Office, Kochi`,
    current: true,
    points: [
      `Guide new entrepreneurs through opening their own ${name} centre.`,
      'Handle franchise enquiries, location discussions and onboarding.',
      'Stay in touch with franchisees after launch to help their centres grow.',
    ],
  },
]

export const contactSection = {
  title: ['Start Your', `${name} Journey`],
  text: 'Call or WhatsApp me and we’ll talk it through. I’ll answer your questions about the franchise, the investment and the next steps.',
  formTitle: 'Franchise Enquiry',
  districts: [
    'Thiruvananthapuram',
    'Kollam',
    'Pathanamthitta',
    'Alappuzha',
    'Kottayam',
    'Idukki',
    'Ernakulam',
    'Thrissur',
    'Palakkad',
    'Malappuram',
    'Kozhikode',
    'Wayanad',
    'Kannur',
    'Kasaragod',
  ],
}

export const footer = {
  tagline: 'Helping entrepreneurs across Kerala start and grow their own digital service centres.',
  services: ['Govt Services', 'Banking Services', 'Matrimony Services', 'Other Services'],
}
