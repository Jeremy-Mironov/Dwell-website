/**
 * ─────────────────────────────────────────────────────────────────────────────
 * SERVICES DATA
 * ─────────────────────────────────────────────────────────────────────────────
 * Single source of truth for all service pages.
 * Used by: Services.astro (homepage/cards), services.astro (list page),
 *          and pages/services/[slug].astro (individual landing pages).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface PainPoint {
  icon: string;
  title: string;
  description: string;
}

export interface Benefit {
  icon: string;
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface GalleryImage {
  url: string;
  alt: string;
  caption: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  iconPath: string;
  heroHeadline: string;
  heroSubheadline: string;
  trustLine: string;
  painPoints: PainPoint[];
  benefits: Benefit[];
  included: string[];
  pricingHeadline: string;
  pricingBody: string;
  pricingFactors: string[];
  galleryImages: GalleryImage[];
  faq: FAQ[];
  relatedSlugs: string[];
}

// ── Reusable SVG icon paths (heroicons outline) ──────────────────────────────

const I = {
  wrench:      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />',
  lightning:   '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />',
  eye:         '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />',
  home:        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />',
  clock:       '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />',
  calendar:    '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />',
  shield:      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />',
  chat:        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />',
  dollar:      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />',
  exclamation: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />',
  check:       '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />',
  clipboard:   '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />',
  map:         '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />',
  refresh:     '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />',
  phone:       '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />',
  trash:       '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />',
  star:        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />',
};

// ── Unsplash placeholder images (replace with real project photos) ─────────────

const PHOTOS = {
  repair1:     'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80',
  repair2:     'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80',
  repair3:     'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80',
  install1:    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
  install2:    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
  install3:    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  inspect1:    'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80',
  inspect2:    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  inspect3:    'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=800&q=80',
  remodel1:    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
  remodel2:    'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80',
  remodel3:    'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=800&q=80',
  emergency1:  'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80',
  emergency2:  'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80',
  emergency3:  'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80',
  maint1:      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
  maint2:      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
  maint3:      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
};

// ── Service definitions ───────────────────────────────────────────────────────

export const services: ServiceData[] = [
  // ── 1. General Repairs ───────────────────────────────────────────────────
  {
    slug: 'general-repairs',
    title: 'General Repairs',
    shortDescription: 'Reliable fixes for plumbing, electrical, drywall, and more — done right the first time.',
    seoTitle: 'General Repairs in Denver, CO',
    seoDescription: 'Need general home repairs in Denver? Small Business Starter handles plumbing drips, drywall damage, fixtures, and everyday fixes with honest pricing and quality workmanship.',
    iconPath: I.wrench,
    heroHeadline: 'Professional General Repairs in Denver, CO',
    heroSubheadline: 'We fix what\'s broken — fast, clean, and right the first time. From leaky faucets to damaged walls, our team handles everyday home repairs so you don\'t have to.',
    trustLine: 'Local service area · Free estimates · Honest pricing · Quality workmanship',
    painPoints: [
      {
        icon: I.exclamation,
        title: 'Small Problems That Keep Getting Worse',
        description: 'A dripping faucet or loose cabinet door may seem minor, but small issues often grow into expensive repairs when left unaddressed.',
      },
      {
        icon: I.dollar,
        title: 'Surprise Bills After the Work Is Done',
        description: 'Vague estimates and hidden charges are frustrating. We give you a clear price before any work begins — no surprises.',
      },
      {
        icon: I.clock,
        title: 'Hard to Find Reliable Help',
        description: 'Finding a trustworthy handyman who shows up on time, does quality work, and leaves your home clean can feel nearly impossible.',
      },
      {
        icon: I.trash,
        title: 'Damage from Poor Previous Workmanship',
        description: 'Repairs done incorrectly cause ongoing problems. We fix it right the first time — and can correct what someone else got wrong.',
      },
    ],
    benefits: [
      { icon: I.clock,  title: 'Fast Response',       description: 'We respond quickly and schedule repairs at a time that works for you.' },
      { icon: I.chat,   title: 'Clear Communication', description: 'We explain what\'s wrong, what we\'ll do, and what it will cost — before we start.' },
      { icon: I.dollar, title: 'Honest Pricing',      description: 'No hidden fees. You get a clear estimate before any work begins.' },
      { icon: I.shield, title: 'Quality Materials',   description: 'We use durable, code-compliant materials so repairs hold up over time.' },
      { icon: I.home,   title: 'Clean Jobsite',       description: 'We protect your home and leave the area as clean — or cleaner — than we found it.' },
      { icon: I.map,    title: 'Local Experience',    description: 'We\'ve worked in Denver and the surrounding area for years and know local homes well.' },
    ],
    included: [
      'In-home assessment and diagnosis',
      'Clear explanation of the problem and repair options',
      'Upfront estimate before work begins',
      'All labor to complete the repair',
      'Parts and materials (sourced and discussed upfront)',
      'Testing to confirm the repair is working correctly',
      'Thorough cleanup of the work area',
      'Final walkthrough with the homeowner',
    ],
    pricingHeadline: 'How Much Do General Repairs Cost?',
    pricingBody: 'Every repair is different. Simple fixes like tightening hardware or patching small holes typically start around $75–$150. More involved repairs — drywall replacement, fixture work, or multi-issue visits — depend on scope, materials, and time. Contact us for a free estimate based on your specific situation.',
    pricingFactors: [
      'Type and complexity of the repair',
      'Number of issues addressed in one visit',
      'Parts and materials required',
      'Time needed to complete the work',
      'Access to the repair area',
      'Whether prep or additional cleanup is needed',
    ],
    galleryImages: [
      { url: PHOTOS.repair1, alt: 'Home repair work in progress', caption: 'General Repair — Denver, CO' },
      { url: PHOTOS.repair2, alt: 'Interior repair and finish work', caption: 'Drywall & Interior Repairs' },
      { url: PHOTOS.repair3, alt: 'Professional handyman repair', caption: 'Fixture & Hardware Repair' },
    ],
    faq: [
      {
        question: 'How much does a general repair job cost?',
        answer: 'It depends on the repair. Simple fixes typically start around $75–$150. We always provide a clear estimate before any work begins so you know what to expect.',
      },
      {
        question: 'Do you offer free estimates?',
        answer: 'Yes. We provide free estimates for all repair work. We\'ll assess the issue and give you an honest price before we start.',
      },
      {
        question: 'How long does a typical repair take?',
        answer: 'Most standard repairs — leaky faucets, drywall patches, door adjustments — take 1–3 hours. Larger or more complex jobs may take longer. We\'ll give you a time estimate upfront.',
      },
      {
        question: 'Do you supply the parts and materials?',
        answer: 'Yes. We source quality, code-compliant materials and include them in your estimate. If you have a specific product you\'d like us to install, we\'re happy to use it.',
      },
      {
        question: 'Can you handle multiple repairs in a single visit?',
        answer: 'Absolutely. Grouping repairs into one visit is efficient and often reduces the overall cost. Let us know everything that needs attention when you call.',
      },
      {
        question: 'What types of repairs do you handle?',
        answer: 'We handle a wide range of repairs including plumbing drips and leaks, drywall damage, door and window adjustments, hardware replacement, caulking, and more.',
      },
      {
        question: 'Do you work in my area?',
        answer: 'We serve Denver and surrounding communities including Aurora, Lakewood, Arvada, Westminster, Thornton, Englewood, and Centennial. Call to confirm service in your area.',
      },
    ],
    relatedSlugs: ['installations', 'remodeling', 'maintenance-plans'],
  },

  // ── 2. Installations ─────────────────────────────────────────────────────
  {
    slug: 'installations',
    title: 'Installations',
    shortDescription: 'Professional installation of fixtures, appliances, and systems with clean, code-compliant results.',
    seoTitle: 'Professional Installations in Denver, CO',
    seoDescription: 'Need a fixture, appliance, or system installed in Denver? Small Business Starter delivers professional, code-compliant installations with clear pricing and a clean jobsite.',
    iconPath: I.lightning,
    heroHeadline: 'Professional Installations in Denver, CO',
    heroSubheadline: 'From new fixtures to major appliances — we install it correctly, safely, and up to code. Skip the DIY risk and get it done right the first time.',
    trustLine: 'Code-compliant work · Local service area · Free estimates · Clean installation',
    painPoints: [
      {
        icon: I.exclamation,
        title: 'Old or Failing Equipment',
        description: 'When a water heater fails or a ceiling fan stops working, you need a reliable replacement installed quickly and correctly.',
      },
      {
        icon: I.shield,
        title: 'Code Compliance Concerns',
        description: 'Improper installation creates safety hazards and fails home inspections. We ensure all work meets current code standards.',
      },
      {
        icon: I.trash,
        title: 'DIY Installations Gone Wrong',
        description: 'Attempting complex installations without the right tools and knowledge can cause damage, leaks, or unsafe conditions. We fix improper installs too.',
      },
      {
        icon: I.clock,
        title: 'Long Wait Times from Large Contractors',
        description: 'Big-box services can leave you waiting weeks for a simple installation. We work on your schedule with faster, more personal service.',
      },
    ],
    benefits: [
      { icon: I.shield,    title: 'Code-Compliant Work',    description: 'All installations meet current local code requirements — important for inspections and insurance.' },
      { icon: I.chat,      title: 'Clear Upfront Pricing',  description: 'We review the job and give you a clear estimate before any work starts.' },
      { icon: I.home,      title: 'Professional Prep',      description: 'We protect surrounding areas and handle safe removal of old equipment.' },
      { icon: I.check,     title: 'Tested and Verified',    description: 'Every installation is tested before we leave to confirm everything works correctly.' },
      { icon: I.clipboard, title: 'Clean Jobsite',          description: 'We remove all packaging, old parts, and debris — your space is ready to use.' },
      { icon: I.map,       title: 'Local Service',          description: 'Based in Denver and serving the surrounding area with fast scheduling and personal attention.' },
    ],
    included: [
      'Site review and measurements',
      'Safe removal and disposal of old unit or fixture',
      'Preparation of the installation area',
      'Full installation of the new unit',
      'All required connections (water, electrical, or gas as applicable)',
      'Code compliance check',
      'Operational test to confirm proper function',
      'Cleanup and debris removal',
      'Final walkthrough with the homeowner',
    ],
    pricingHeadline: 'How Much Does an Installation Cost?',
    pricingBody: 'Installation costs vary based on the type of unit, job complexity, and any prep work required. Simple fixture installations typically start around $100–$200. Appliances and larger systems such as water heaters vary depending on the scope. Contact us for a free estimate specific to your project.',
    pricingFactors: [
      'Type of unit or fixture being installed',
      'Whether old equipment needs removal and disposal',
      'Complexity of required connections (water, gas, electrical)',
      'Any modifications needed to existing systems',
      'Access to the installation area',
      'Materials or parts required',
    ],
    galleryImages: [
      { url: PHOTOS.install1, alt: 'Professional appliance installation', caption: 'Appliance Installation — Denver, CO' },
      { url: PHOTOS.install2, alt: 'Fixture installation in kitchen', caption: 'Kitchen Fixture Installation' },
      { url: PHOTOS.install3, alt: 'Professional installation work', caption: 'System Installation — Residential' },
    ],
    faq: [
      {
        question: 'What kinds of items do you install?',
        answer: 'We install a wide range of fixtures and appliances including ceiling fans, light fixtures, faucets, toilets, dishwashers, garbage disposals, water heaters, and more. Contact us with your specific need.',
      },
      {
        question: 'Do you remove and dispose of old equipment?',
        answer: 'Yes. Old unit removal and disposal is included in most installations. We\'ll confirm this when we provide your estimate.',
      },
      {
        question: 'Do I need to buy the unit first, or can you source it?',
        answer: 'Either works. You\'re welcome to provide the unit you\'d like installed, or we can help you select and source an appropriate replacement.',
      },
      {
        question: 'Is the work code-compliant?',
        answer: 'Yes. All installations are performed to meet current local code standards, which matters for home inspections and insurance.',
      },
      {
        question: 'How long does a typical installation take?',
        answer: 'Most fixture installations take 1–3 hours. Water heaters and larger appliances typically take 2–4 hours depending on the setup and any required modifications.',
      },
      {
        question: 'Do you offer free estimates?',
        answer: 'Yes. We assess the job and provide a clear, no-obligation estimate before any work begins.',
      },
    ],
    relatedSlugs: ['general-repairs', 'remodeling', 'maintenance-plans'],
  },

  // ── 3. Inspections ───────────────────────────────────────────────────────
  {
    slug: 'inspections',
    title: 'Inspections',
    shortDescription: 'Thorough property inspections to catch issues before they become costly problems.',
    seoTitle: 'Property Inspections in Denver, CO',
    seoDescription: 'Get a thorough property inspection in Denver. Small Business Starter helps homebuyers, sellers, and owners identify issues early — before they become expensive problems.',
    iconPath: I.eye,
    heroHeadline: 'Property Inspections in Denver, CO',
    heroSubheadline: 'Know exactly what you\'re buying, selling, or maintaining. Our thorough inspections find issues early so you can plan, negotiate, or act before small problems become large expenses.',
    trustLine: 'Detailed written report · Photos included · Honest findings · Local area expertise',
    painPoints: [
      {
        icon: I.exclamation,
        title: 'Hidden Defects You Don\'t Know About',
        description: 'Many serious problems — water intrusion, electrical hazards, structural wear — aren\'t visible to the untrained eye. An inspection finds what you might miss.',
      },
      {
        icon: I.dollar,
        title: 'Buying or Selling Without Full Information',
        description: 'Going into a real estate transaction without an independent inspection means making major financial decisions without a complete picture.',
      },
      {
        icon: I.clock,
        title: 'Aging Systems You Haven\'t Assessed',
        description: 'HVAC, plumbing, and electrical systems have limited lifespans. Knowing their current condition helps you plan and avoid emergency failures.',
      },
      {
        icon: I.home,
        title: 'Deferred Maintenance Adding Up',
        description: 'Small items that were never addressed tend to compound over time. A proactive inspection gives you a clear picture of what needs attention now versus later.',
      },
    ],
    benefits: [
      { icon: I.clipboard, title: 'Detailed Written Report',   description: 'You receive a thorough written report documenting all findings, organized by system and priority.' },
      { icon: I.eye,       title: 'Photo Documentation',       description: 'Key findings are supported with clear photos so you can see exactly what was observed.' },
      { icon: I.chat,      title: 'Plain-Language Findings',   description: 'We explain findings in plain terms — not technical jargon — so you understand what matters.' },
      { icon: I.shield,    title: 'Honest, Unbiased Review',   description: 'Our goal is to give you an accurate picture of the property\'s condition — no alarm, no downplay.' },
      { icon: I.map,       title: 'Local Area Knowledge',      description: 'We know common issues found in Denver homes and the local building environment.' },
      { icon: I.dollar,    title: 'Plan Ahead with Confidence', description: 'Use your report to negotiate, budget for repairs, or make informed decisions about the property.' },
    ],
    included: [
      'Full exterior inspection (roof, siding, foundation, drainage)',
      'Interior inspection (walls, ceilings, floors, windows, doors)',
      'Plumbing systems review (visible pipes, fixtures, water heater)',
      'Electrical systems review (panel, outlets, visible wiring)',
      'HVAC systems assessment',
      'Attic and crawl space review (as accessible)',
      'Photo documentation of all notable findings',
      'Written report with findings and prioritized recommendations',
    ],
    pricingHeadline: 'How Much Does a Property Inspection Cost?',
    pricingBody: 'Inspection costs depend on the property size, age, and scope. Most residential inspections are priced as a flat fee. Contact us with your property details for a specific, upfront quote with no surprises.',
    pricingFactors: [
      'Square footage of the property',
      'Age of the property and its systems',
      'Number of stories and structures included',
      'Accessibility of attic, crawl space, and mechanical areas',
      'Scope of inspection (pre-purchase, pre-sale, or proactive)',
      'Any additional specialized assessments requested',
    ],
    galleryImages: [
      { url: PHOTOS.inspect1, alt: 'Property inspection in progress', caption: 'Pre-Purchase Inspection — Denver, CO' },
      { url: PHOTOS.inspect2, alt: 'Exterior property inspection', caption: 'Exterior & Roof Assessment' },
      { url: PHOTOS.inspect3, alt: 'Interior home inspection', caption: 'Interior Systems Inspection' },
    ],
    faq: [
      {
        question: 'Who should get a property inspection?',
        answer: 'Anyone buying, selling, or maintaining a property benefits from an inspection. Buyers use them to understand what they\'re purchasing. Sellers use them to identify and address issues before listing. Owners use them to stay ahead of maintenance.',
      },
      {
        question: 'How long does an inspection take?',
        answer: 'Most residential inspections take 2–4 hours depending on the size and condition of the property. You\'ll receive your written report shortly after.',
      },
      {
        question: 'Do I need to be present during the inspection?',
        answer: 'We recommend it, especially for purchase inspections. It\'s an opportunity to ask questions and understand the findings firsthand.',
      },
      {
        question: 'What does the inspection report include?',
        answer: 'The report covers all major systems and components, with photos of notable findings, a description of each issue, and prioritized recommendations.',
      },
      {
        question: 'Does your inspection include the roof?',
        answer: 'Yes. We include a roof assessment as part of the standard inspection, covering visible roof conditions, drainage, and flashings.',
      },
      {
        question: 'Do you offer free estimates?',
        answer: 'Yes. Contact us with your property details and we\'ll provide a clear, flat-fee quote before scheduling.',
      },
      {
        question: 'Can you help with repairs found during the inspection?',
        answer: 'Yes. If the inspection identifies issues you\'d like addressed, we can provide repair services and estimates for the work needed.',
      },
    ],
    relatedSlugs: ['general-repairs', 'remodeling', 'maintenance-plans'],
  },

  // ── 4. Remodeling ────────────────────────────────────────────────────────
  {
    slug: 'remodeling',
    title: 'Remodeling',
    shortDescription: 'Transform kitchens, bathrooms, and living spaces with expert craftsmanship and attention to detail.',
    seoTitle: 'Home Remodeling in Denver, CO',
    seoDescription: 'Ready to remodel in Denver? Small Business Starter handles kitchen, bathroom, and basement remodels with quality craftsmanship, clear communication, and projects completed on time.',
    iconPath: I.home,
    heroHeadline: 'Home Remodeling in Denver, CO',
    heroSubheadline: 'Transform your space with expert craftsmanship and a team that communicates clearly from start to finish. Kitchens, bathrooms, basements, and more — done right.',
    trustLine: 'Detailed project planning · Clear communication · Quality materials · Local experts',
    painPoints: [
      {
        icon: I.home,
        title: 'Outdated Spaces That Don\'t Work for You',
        description: 'An outdated kitchen, cramped bathroom, or unfinished basement limits how you live in and enjoy your home. A remodel changes that.',
      },
      {
        icon: I.exclamation,
        title: 'Water Damage or Hidden Structural Issues',
        description: 'Many remodels uncover water damage, mold, or structural wear that must be properly addressed before new finishes go in.',
      },
      {
        icon: I.trash,
        title: 'Previous Work Done Poorly',
        description: 'Shortcuts, code violations, and poor craftsmanship from prior work make a space look and function worse. We do it right.',
      },
      {
        icon: I.dollar,
        title: 'Scope Creep and Unclear Budgets',
        description: 'Remodeling can spiral without clear planning. We provide detailed written proposals and stay in communication throughout the project.',
      },
    ],
    benefits: [
      { icon: I.clipboard, title: 'Detailed Project Planning',  description: 'We review the space, discuss your goals, and create a clear project plan before any work begins.' },
      { icon: I.chat,      title: 'Clear Communication',        description: 'You\'re kept informed at every stage — no surprises about progress, timeline, or costs.' },
      { icon: I.star,      title: 'Quality Craftsmanship',      description: 'Every detail matters. We finish spaces to a high standard that holds up over time.' },
      { icon: I.shield,    title: 'Quality Materials',          description: 'We help you select durable materials appropriate for your budget and the project scope.' },
      { icon: I.home,      title: 'Clean Jobsite Daily',        description: 'We respect your home. Work areas are kept organized and cleaned regularly throughout the project.' },
      { icon: I.check,     title: 'Final Walkthrough',          description: 'We walk through the completed project with you and address any items before considering the job done.' },
    ],
    included: [
      'Initial consultation and project review',
      'Detailed scope of work and written proposal',
      'Material selection guidance and recommendations',
      'Demolition and removal of existing materials',
      'Structural, plumbing, or electrical rough-in (as required)',
      'Installation of new finishes and fixtures',
      'Final trim and detail finish work',
      'Daily jobsite cleanup',
      'Final walkthrough and punch list completion',
    ],
    pricingHeadline: 'How Much Does a Home Remodel Cost?',
    pricingBody: 'Remodeling costs vary widely based on the space, scope, and materials. Bathroom remodels typically range from $5,000 to $25,000+. Kitchen remodels range from $10,000 to $50,000+ depending on size and scope. Basement finishing varies by square footage and finish level. We provide detailed proposals so you know exactly what you\'re getting.',
    pricingFactors: [
      'Size and scope of the project',
      'Materials and finishes selected',
      'Structural, plumbing, or electrical work required',
      'Demolition and disposal costs',
      'Current condition of the space',
      'Custom features or special requirements',
      'Timeline and scheduling',
    ],
    galleryImages: [
      { url: PHOTOS.remodel1, alt: 'Kitchen remodel project', caption: 'Kitchen Remodel — Denver, CO' },
      { url: PHOTOS.remodel2, alt: 'Bathroom renovation project', caption: 'Bathroom Renovation — Aurora, CO' },
      { url: PHOTOS.remodel3, alt: 'Interior renovation finished', caption: 'Interior Renovation — Lakewood, CO' },
    ],
    faq: [
      {
        question: 'How long does a remodeling project take?',
        answer: 'It depends on the scope. Bathroom remodels typically take 1–3 weeks. Kitchen remodels take 3–6 weeks or more. Basement finishing varies with complexity. We provide a detailed schedule in our proposal.',
      },
      {
        question: 'Do you handle design as well as construction?',
        answer: 'We can help with material selection, layout recommendations, and practical design guidance. For full architectural design, we can refer you to a design professional if needed.',
      },
      {
        question: 'Will you provide a detailed written estimate?',
        answer: 'Yes. We provide a clear written proposal outlining all work to be done, materials, timeline, and cost — before any work begins.',
      },
      {
        question: 'What happens if unexpected issues are found during demolition?',
        answer: 'We stop, inform you of what was found, discuss the options, and get your approval before proceeding. You\'re always in control of decisions that affect cost or scope.',
      },
      {
        question: 'Do you handle permits?',
        answer: 'We discuss permit requirements during the planning phase. For projects that require permits, we advise on the process and can help coordinate where appropriate.',
      },
      {
        question: 'Do you work on kitchens, bathrooms, and basements?',
        answer: 'Yes. We handle kitchen and bathroom remodels, basement finishing, laundry rooms, and general interior renovation work.',
      },
      {
        question: 'Can I supply my own materials or fixtures?',
        answer: 'Yes. You\'re welcome to supply specific materials or fixtures you\'ve already selected. We\'ll review them during the planning phase to ensure compatibility.',
      },
    ],
    relatedSlugs: ['general-repairs', 'installations', 'inspections'],
  },

  // ── 5. Emergency Service ─────────────────────────────────────────────────
  {
    slug: 'emergency-service',
    title: 'Emergency Service',
    shortDescription: '24/7 emergency response when you need help fast — we\'re just a phone call away.',
    seoTitle: '24/7 Emergency Repair Service in Denver, CO',
    seoDescription: 'Home emergency in Denver? Small Business Starter is available 24/7 for burst pipes, electrical failures, storm damage, and other urgent repairs. Call now for fast response.',
    iconPath: I.clock,
    heroHeadline: '24/7 Emergency Service in Denver, CO',
    heroSubheadline: 'When something goes wrong, we\'re ready — any hour, any day. Fast response for burst pipes, electrical failures, storm damage, and other urgent home problems.',
    trustLine: '24/7 availability · Rapid response · Local team · No problem too urgent',
    painPoints: [
      {
        icon: I.exclamation,
        title: 'Burst Pipes or Active Leaks',
        description: 'Water damage spreads fast. A burst pipe or major leak needs immediate attention to minimize damage to your home and belongings.',
      },
      {
        icon: I.lightning,
        title: 'Electrical Failures or Hazards',
        description: 'Power outages, tripped breakers that won\'t reset, or visible electrical damage require fast, professional attention for safety.',
      },
      {
        icon: I.home,
        title: 'Storm Damage',
        description: 'Severe weather can cause immediate structural damage, flooding, or compromised entry points that need to be secured quickly.',
      },
      {
        icon: I.clock,
        title: 'Problems That Can\'t Wait Until Morning',
        description: 'Some situations don\'t hold for a weekday appointment. Our emergency line is staffed around the clock so you\'re never left managing a crisis alone.',
      },
    ],
    benefits: [
      { icon: I.phone,   title: '24/7 Availability',       description: 'Our emergency line is available around the clock — evenings, weekends, and holidays.' },
      { icon: I.clock,   title: 'Rapid Dispatch',           description: 'We prioritize emergency calls and dispatch quickly to minimize further property damage.' },
      { icon: I.shield,  title: 'Safe, Professional Work',  description: 'Emergency situations require careful, systematic responses. We resolve issues correctly, not just quickly.' },
      { icon: I.chat,    title: 'Clear Communication',      description: 'We keep you informed throughout — what we found, what we\'re doing, and what comes next.' },
      { icon: I.dollar,  title: 'Transparent Emergency Rates', description: 'We\'re upfront about emergency service pricing so you know what to expect before we arrive.' },
      { icon: I.map,     title: 'Local Team',               description: 'We\'re based in the Denver area — faster response times than out-of-area services.' },
    ],
    included: [
      '24/7 emergency response line',
      'Rapid dispatch to your location',
      'Initial assessment of the problem and immediate risks',
      'Stabilization work to prevent further damage',
      'Emergency repair to resolve the urgent issue',
      'Documentation of all work performed',
      'Follow-up recommendation for any permanent repairs needed',
    ],
    pricingHeadline: 'How Much Does Emergency Service Cost?',
    pricingBody: 'Emergency service rates are higher than standard rates due to after-hours availability and priority dispatch. We are transparent about emergency pricing before we arrive. Total cost depends on the type of issue, parts needed, and time required. Call us immediately for urgent situations — we\'ll give you a quick assessment over the phone.',
    pricingFactors: [
      'Time of call (after-hours, weekend, or holiday)',
      'Type and complexity of the emergency',
      'Parts and materials needed on-site',
      'Distance to your location',
      'Extent of damage or problem severity',
      'Time required to resolve the issue',
    ],
    galleryImages: [
      { url: PHOTOS.emergency1, alt: 'Emergency plumbing repair', caption: 'Emergency Plumbing — Denver, CO' },
      { url: PHOTOS.emergency2, alt: 'Emergency repair service', caption: 'Rapid Response Repair Service' },
      { url: PHOTOS.emergency3, alt: 'Professional emergency response', caption: 'Emergency Service — After Hours' },
    ],
    faq: [
      {
        question: 'What counts as an emergency?',
        answer: 'Emergencies include active water leaks or burst pipes, electrical hazards or failures, storm damage that compromises your home\'s structure or security, and any situation that creates immediate risk to your property or safety.',
      },
      {
        question: 'How fast can you respond?',
        answer: 'Response time depends on our current schedule and your location. We prioritize emergencies and dispatch as quickly as possible. Call us immediately and we\'ll give you an estimated arrival time.',
      },
      {
        question: 'Are emergency service rates higher?',
        answer: 'Yes. After-hours emergency rates are higher than standard daytime rates. We\'re transparent about this and will confirm the rate before dispatching.',
      },
      {
        question: 'What if I smell gas?',
        answer: 'Leave the building immediately and call your gas utility company\'s emergency line first. Once you\'re safe and the utility has addressed the immediate hazard, contact us for related repair work.',
      },
      {
        question: 'Should I shut off water or power before you arrive?',
        answer: 'For burst pipes, shut off your main water supply if you can do so safely. For electrical issues, do not work on electrical panels yourself. We\'ll advise you when you call.',
      },
      {
        question: 'Can you handle the permanent repair after the emergency?',
        answer: 'Yes. Emergency service resolves the immediate problem, but may require a follow-up permanent repair. We\'ll explain what\'s needed and schedule the follow-up work.',
      },
    ],
    relatedSlugs: ['general-repairs', 'installations', 'maintenance-plans'],
  },

  // ── 6. Maintenance Plans ─────────────────────────────────────────────────
  {
    slug: 'maintenance-plans',
    title: 'Maintenance Plans',
    shortDescription: 'Scheduled preventive maintenance to protect your property and avoid surprise repair bills.',
    seoTitle: 'Home Maintenance Plans in Denver, CO',
    seoDescription: 'Protect your Denver home with a preventive maintenance plan. Small Business Starter\'s scheduled maintenance programs keep your systems running and help you avoid costly surprises.',
    iconPath: I.calendar,
    heroHeadline: 'Home Maintenance Plans in Denver, CO',
    heroSubheadline: 'Protect your home with regular care before small issues become big bills. Our maintenance plans keep your systems running smoothly and your home in good condition year-round.',
    trustLine: 'Scheduled visits · Multi-system coverage · Priority scheduling · Local service area',
    painPoints: [
      {
        icon: I.dollar,
        title: 'Surprise Repair Bills',
        description: 'Unexpected breakdowns are expensive and disruptive. Regular maintenance catches issues early — before they become emergency repairs.',
      },
      {
        icon: I.clock,
        title: 'Systems Overdue for Service',
        description: 'HVAC filters, water heater maintenance, plumbing checks — most homeowners know these things need attention but never find time to schedule them.',
      },
      {
        icon: I.home,
        title: 'Seasonal Tasks That Keep Getting Skipped',
        description: 'Winterizing plumbing, checking weatherstripping, clearing drains — seasonal tasks that protect your home often go undone without a system in place.',
      },
      {
        icon: I.refresh,
        title: 'Equipment Failing Earlier Than It Should',
        description: 'Without regular maintenance, HVAC systems, water heaters, and other equipment fail sooner than expected. Maintenance extends useful life and saves money.',
      },
    ],
    benefits: [
      { icon: I.calendar,  title: 'Scheduled and Predictable',   description: 'Visits are arranged in advance so you always know when your home is being maintained.' },
      { icon: I.shield,    title: 'Multi-System Coverage',        description: 'We check plumbing, HVAC basics, electrical, exterior, and more in a single maintenance visit.' },
      { icon: I.clock,     title: 'Priority Scheduling',          description: 'Plan members get priority scheduling for repairs and service calls.' },
      { icon: I.dollar,    title: 'Avoid Expensive Surprises',    description: 'Catching small problems early costs far less than emergency repairs or premature equipment replacement.' },
      { icon: I.clipboard, title: 'Written Summary Every Visit',  description: 'You receive a clear summary of what was checked, what was found, and any recommended follow-up.' },
      { icon: I.refresh,   title: 'Extended Equipment Life',      description: 'Properly maintained systems last longer, saving you money on early replacement costs.' },
    ],
    included: [
      'Scheduled maintenance visits (frequency based on selected plan)',
      'Multi-system inspection checklist at each visit',
      'HVAC filter inspection and replacement',
      'Plumbing check (fixtures, drains, water heater)',
      'Exterior and drainage review',
      'Minor tune-ups and adjustments during the visit',
      'Written visit summary with findings and recommendations',
      'Priority scheduling for repair calls',
      'Seasonal preparation checklist (winter and spring)',
    ],
    pricingHeadline: 'How Much Does a Maintenance Plan Cost?',
    pricingBody: 'Maintenance plan pricing depends on the frequency of visits, home size, and systems included. Plans are available on quarterly, bi-annual, and annual schedules. Contact us to discuss the right plan for your home — we\'ll design a program that fits your situation and budget.',
    pricingFactors: [
      'Frequency of scheduled visits (quarterly, bi-annual, or annual)',
      'Size and age of the home',
      'Number of systems included in the plan',
      'Current condition of home systems',
      'Optional add-ons or specialized services',
      'Distance from our service area',
    ],
    galleryImages: [
      { url: PHOTOS.maint1, alt: 'HVAC maintenance service', caption: 'HVAC & Systems Maintenance — Denver, CO' },
      { url: PHOTOS.maint2, alt: 'Home maintenance inspection', caption: 'Preventive Maintenance Visit' },
      { url: PHOTOS.maint3, alt: 'Exterior property maintenance', caption: 'Seasonal Maintenance — Exterior Review' },
    ],
    faq: [
      {
        question: 'What does a maintenance plan include?',
        answer: 'Each visit includes a multi-system inspection, minor tune-ups, filter service, exterior checks, and a written summary. The exact scope depends on your plan and home.',
      },
      {
        question: 'How often do you visit?',
        answer: 'We offer quarterly (4 visits/year), bi-annual (2 visits/year), and annual plans. We can recommend the right frequency based on your home\'s age and condition.',
      },
      {
        question: 'Can I cancel the plan?',
        answer: 'Yes. We ask that you contact us in advance, and we\'ll discuss the cancellation terms when you sign up. We aim to be flexible.',
      },
      {
        question: 'What happens if something is found during a maintenance visit?',
        answer: 'We document the finding, explain it to you clearly, and recommend the appropriate action. Minor items may be addressed during the visit. Larger repairs are quoted separately.',
      },
      {
        question: 'Do maintenance plan members get priority scheduling?',
        answer: 'Yes. Plan members receive priority scheduling for service calls. Any applicable benefits are outlined in your plan agreement.',
      },
      {
        question: 'What systems do you cover?',
        answer: 'We cover plumbing, HVAC basics, exterior and drainage, minor electrical, weatherstripping, and general property condition. Specialized systems may require a dedicated specialist.',
      },
      {
        question: 'What areas do you serve?',
        answer: 'We serve Denver and surrounding areas including Aurora, Lakewood, Arvada, Westminster, Thornton, Englewood, and Centennial.',
      },
    ],
    relatedSlugs: ['general-repairs', 'installations', 'emergency-service'],
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(service: ServiceData): ServiceData[] {
  return service.relatedSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is ServiceData => s !== undefined);
}
