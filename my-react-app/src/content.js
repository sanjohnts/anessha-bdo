// ─────────────────────────────────────────────────────────────
// All the text on the landing page lives in this file.
// Edit it, save, and the page updates.
//
// Section titles are written as [normal part, bold part],
// e.g. ['How It', 'Works'] shows as "How It **Works**".
//
// e-Mithram details below come from emitram.com and the e-Mithram
// franchise brochure (December 2026).
//
// The longer version of this site (about, training, awards, stories,
// FAQ, experience) is in the git history: commit d2fdb5b.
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
  email: '', // optional: add an email to show it on the site
  linkedin: '', // optional: add a LinkedIn profile link to show it on the site
}

export const company = {
  name,
  centres: '2940+',
  office: [`${name} Head Office`, 'Kadavanthra', 'Kochi 682020'],
  website: 'https://emitram.com',
  youtube: 'https://www.youtube.com/@emithram.csc',
}

export const servicesSection = {
  title: ['Services Your Centre', 'Can Offer'],
  sub: 'Government and private services under one roof. You get the training and backend support to offer them all.',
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
}
