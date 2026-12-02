export const plantation = '/images/coffee-hills.png';
export const heroBackground = '/images/hero/Container-royal.webp';
export const aboutHeroImage = '/images/about/about-hero-bowl-v2.webp';
export const qualityHeroImage = '/images/quality-export/quality-hero-containers.webp';
export const cardamomFeatureImage = '/images/Cardamom/Green%20Cardamom.webp';

export type NavItem = {
  label: string;
  to: string;
  isDownload?: boolean;
  isCta?: boolean;
};

export const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Products', to: '/products' },
  { label: 'Quality & Certifications', to: '/quality' },
  { label: 'Sourcing & Export', to: '/sourcing' },
  { label: 'Download Catalogue', to: '/Cholan-Impex-Product-Catalogue.pdf', isDownload: true },
  { label: 'Request a Quote', to: '/quote', isCta: true },
  { label: 'Contact Us', to: '/contact' },
];

export const nav: [string, string][] = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Our Products', '/products'],
  ['Quality & Certifications', '/quality'],
  ['Sourcing & Export', '/sourcing'],
  ['Request a Quote', '/quote'],
  ['Contact Us', '/contact'],
];

export const tickerItems = [
  'Indian Coffee Exporter',
  'Green Coffee Bean Exporter India',
  'Arabica & Robusta Suppliers',
  'Indian Cardamom Exporter',
  'Rooted in Chola Trade Heritage',
  'Quality from Origin to Export',
  'European & Global Import Standards',
  'Transparent B2B Partnerships',
  'Chennai Port Logistics Hub',
  'Agricultural Product Exporter India',
];

export type WhyChooseItem = {
  id: 'sourcing' | 'quality' | 'global' | 'partnership';
  title: string;
  description: string;
};

export const whyChooseUs: WhyChooseItem[] = [
  {
    id: 'sourcing',
    title: 'Responsible Sourcing',
    description: 'Commitment to sourcing quality Indian agricultural products directly from established growing regions and vetted estates.',
  },
  {
    id: 'quality',
    title: 'Quality Commitment',
    description: 'Close attention to international buyer requirements, grade accuracy, moisture thresholds, and pre shipment sample approval.',
  },
  {
    id: 'global',
    title: 'Global Trade Focus',
    description: 'Connecting Indian coffee, cardamom, and spices with European and international importers under structured export terms.',
  },
  {
    id: 'partnership',
    title: 'long term Partnerships',
    description: 'Transparent communication, dependable documentation, and reliable business relationships built for repeat trade.',
  },
];

export type SourcingStep = {
  step: string;
  title: string;
  description: string;
};

export const sourcingProcess: SourcingStep[] = [
  {
    step: '01',
    title: 'Product Sourcing',
    description: 'Identifying verified estates, curing works, and spice cooperatives across Karnataka, Kerala, and Tamil Nadu matching your grade brief.',
  },
  {
    step: '02',
    title: 'Quality Inspection',
    description: 'Moisture verification, screen size grading, defect analysis, and pre shipment buyer sample approval (third-party inspection on request).',
  },
  {
    step: '03',
    title: 'Export Packaging',
    description: '60 kg export grade jute bags with optional hermetic inner lining for coffee, and vacuum sealed or poly lined  food grade cartons for cardamom and spices.',
  },
  {
    step: '04',
    title: 'Export Documentation',
    description: 'Preparation of commercial invoice, packing list, bill of lading, certificate of origin, and phytosanitary documentation.',
  },
  {
    step: '05',
    title: 'Shipping & Logistics Coordination',
    description: 'Coordinated inland movement to Chennai or South Indian ports for FCL and LCL sea freight as well as urgent air freight.',
  },
  {
    step: '06',
    title: 'International Delivery Arrangements',
    description: 'Structured execution under agreed Incoterms (FOB, CIF, CFR, EXW) with proactive milestone updates through to destination port.',
  },
];

/**
 * Editable Registrations & Certifications Registry.
 * Update `status` to 'Obtained' and add `registrationNumber` once each certificate is issued.
 * Do not add placeholder numbers or logos before official issuance.
 */
export type CertificationItem = {
  id: string;
  name: string;
  fullName: string;
  issuingAuthority: string;
  purpose: string;
  status: 'Registration in Progress' | 'Obtained';
  registrationNumber?: string;
};

export const certifications: CertificationItem[] = [
  {
    id: 'iec',
    name: 'IEC',
    fullName: 'Importer-Exporter Code',
    issuingAuthority: 'Directorate General of Foreign Trade (DGFT), India',
    purpose: 'Mandatory statutory registration for international export and import operations from India.',
    status: 'Registration in Progress',
  },
  {
    id: 'gst',
    name: 'GST',
    fullName: 'Goods and Services Tax Registration',
    issuingAuthority: 'Goods and Services Tax Council, Government of India',
    purpose: 'National tax compliance and zero-rated export invoicing under Indian trade regulations.',
    status: 'Registration in Progress',
  },
  {
    id: 'coffee-board-rcmc',
    name: 'Coffee Board RCMC',
    fullName: 'Registration-Cum-Membership Certificate',
    issuingAuthority: 'Coffee Board of India',
    purpose: 'Authorised exporter registration for Indian Arabica and Robusta green coffee shipments.',
    status: 'Registration in Progress',
  },
];

export const logistics = [
  ['01', 'Quality assurance', 'Product grade verification', 'Moisture & sample checks', 'Third-party inspection'],
  ['02', 'Considered packaging', 'export grade food packaging', 'Full container shipments', 'Part container consolidation'],
  ['03', 'Seamless shipping', 'Sea & air freight', 'FOB · CIF · CFR · EXW', 'Updates at every stage'],
  ['04', 'Every detail documented', 'Commercial invoice & packing list', 'Certificate of origin', 'Phytosanitary documentation'],
];

export const logisticsImages: [string, string][] = [
  ['/images/quality-export/Quality%20assurance.png', 'Product grade verification, moisture checks, and sample approval'],
  ['/images/quality-export/Considered%20packaging.png', 'export standard, food grade packaging for container loads'],
  ['/images/quality-export/Seamless%20shipping.png', 'Sea and air freight coordination from India'],
  ['/images/quality-export/Every%20detail%20documented.png', 'Commercial invoice, packing list, origin and phytosanitary documents'],
];

export const aboutSlides: [string, string][] = [
  ['/images/about/coffee_bean.webp', 'Roasted and whole Indian coffee beans'],
  ['/images/about/green_coffee_bean.webp', 'Sorted green coffee beans from South India'],
  ['/images/about/green_cardamom.webp', 'Vibrant South Indian green cardamom pods'],
  ['/images/about/spicies.webp', 'Selected South Indian export spices'],
];

export const companyInfo = {
  name: 'Cholan Impex Private Limited',
  shortName: 'Cholan Impex',
  founder: 'Subiya Mehraj',
  founderRole: 'Founder and Managing Director',
  coFounder: 'Sanaullah N',
  coFounderRole: 'Co-Founder and Managing Director',
  email: 'exports@cholanimpex.com',
  infoEmail: 'info@cholanimpex.com',
  phoneDisplay: '+91 98404 67722',
  phoneHref: 'tel:+919840467722',
  whatsappHref: 'https://wa.me/919840467722',
  telegramHref: 'https://t.me/CholanImpex',
  linkedinHref: 'https://www.linkedin.com/in/cholan-impex-4b4648443/',
  facebookHref: 'https://www.facebook.com/profile.php?id=61595417307742',
  instagramHref: 'https://www.instagram.com/cholan_impex?jplx=MWFyaWk1ZzJiN25oaw==',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Thambu+Chetty+Street+George+Town+Chennai+600001',
  addressLine: '126/2-02 (269/02-2), Thambu Chetty Street, George Town, Mannady, Chennai, Tamil Nadu – 600001, India.',
  streetShort: 'Thambu Chetty Street, George Town · 600001',
  catalogueUrl: '/Cholan-Impex-Product-Catalogue.pdf',
  gaMeasurementId: '', // Set your GA4 Measurement ID (e.g. 'G-XXXXXXXXXX') when live
  rfqEndpoint: import.meta.env.VITE_RFQ_ENDPOINT || '',
};
