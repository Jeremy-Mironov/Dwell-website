/**
 * ─────────────────────────────────────────────────────────────────────────────
 * PROJECTS DATA
 * ─────────────────────────────────────────────────────────────────────────────
 * Each project maps to a service page via serviceSlug.
 * Homepage shows the 3 most recent (getRecentProjects).
 * Service pages show projects where serviceSlug === service.slug.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface GalleryImage {
  url: string;
  alt: string;
}

export interface ProjectData {
  slug: string;
  title: string;
  serviceCategory: string;
  serviceSlug: string;
  industry: string;
  businessType: string;
  location: string;
  shortDescription: string;
  fullDescription: string;
  mainImage: string;
  galleryImages: GalleryImage[];
  projectType: string;
  timeline: string;
  status: string;
  year: number;
  clientType: string;
  servicesProvided: string[];
  mainGoal: string;
  challenge: string;
  solution: string;
  results: string[];
  features: string[];
  resultHighlight: string;
  filterTags: string[];
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
}

// ── Filter categories (match service slugs) ──────────────────────────────────

export const PROJECT_FILTER_CATEGORIES = [
  { value: 'all',               label: 'All Projects' },
  { value: 'general-repairs',   label: 'Repairs' },
  { value: 'installations',     label: 'Installations' },
  { value: 'inspections',       label: 'Inspections' },
  { value: 'remodeling',        label: 'Remodeling' },
  { value: 'emergency-service', label: 'Emergency' },
  { value: 'maintenance-plans', label: 'Maintenance' },
] as const;

// ── Placeholder Unsplash images ───────────────────────────────────────────────

const P = {
  plumbing:     'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=900&q=80',
  electrical:   'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80',
  houseExt:     'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=900&q=80',
  bathroom:     'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=80',
  kitchen:      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80',
  construction: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80',
  interior:     'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=900&q=80',
  tools:        'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=900&q=80',
  deck:         'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80',
  painting:     'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=900&q=80',
};

// ── Projects ──────────────────────────────────────────────────────────────────

export const projects: ProjectData[] = [

  // ── 1. General Repairs ────────────────────────────────────────────────────
  {
    slug: 'kitchen-plumbing-repair',
    title: 'Kitchen Faucet & Under-Sink Plumbing Repair',
    serviceCategory: 'general-repairs',
    serviceSlug: 'general-repairs',
    industry: 'Residential Plumbing',
    businessType: 'home-services',
    location: 'Denver, CO',
    shortDescription: 'Dripping faucet, corroded supply line, and a leaking P-trap — all resolved in a single visit with no surprises on the bill.',
    fullDescription: 'The homeowner had been dealing with a steady faucet drip and a slow leak under the kitchen sink for several weeks. Closer inspection revealed a worn cartridge in the faucet, a corroded stainless supply line, and a cracked P-trap assembly allowing water to pool inside the cabinet.',
    mainImage: P.plumbing,
    galleryImages: [
      { url: P.tools,     alt: 'Repair tools and parts laid out before the kitchen plumbing job' },
      { url: P.plumbing,  alt: 'Under-sink plumbing connections replaced during the repair' },
      { url: P.interior,  alt: 'Clean, dry cabinet under sink after plumbing repair completed' },
    ],
    projectType: 'Plumbing Repair',
    timeline: '1 day',
    status: 'Completed',
    year: 2024,
    clientType: 'Local Homeowner',
    servicesProvided: ['Faucet Repair', 'Supply Line Replacement', 'P-Trap Replacement', 'Shut-Off Valve Check'],
    mainGoal: 'Eliminate the faucet drip and under-sink leak in a single visit without disrupting the household.',
    challenge: 'The faucet cartridge was worn and causing a constant drip. The supply line showed active corrosion at the connection point, and the P-trap had a crack along the fitting that had been dripping unnoticed for some time — moisture had started to affect the cabinet floor.',
    solution: 'We replaced the faucet cartridge with an OEM-spec part, installed a new braided stainless supply line, replaced the P-trap assembly, and confirmed both shut-off valves operated correctly. The cabinet floor was dried and the area was left clean.',
    results: [
      'Faucet drip fully eliminated',
      'Under-sink area clean and completely dry',
      'Supply line and P-trap replaced with quality parts',
      'Shut-off valves confirmed fully functional',
      'Completed in under 2 hours with no mess left behind',
    ],
    features: [
      'Faucet cartridge diagnosis and replacement',
      'Braided stainless supply line installation',
      'P-trap assembly replacement',
      'Shut-off valve operation check',
      'Cabinet moisture assessment',
      'Full cleanup on completion',
    ],
    resultHighlight: 'Same-Day Fix',
    filterTags: ['general-repairs'],
    seoTitle: 'Kitchen Plumbing Repair in Denver, CO',
    seoDescription: 'Dripping faucet and under-sink leak repaired in a single visit in Denver. Faucet cartridge, supply line, and P-trap replaced with quality parts.',
    featured: false,
  },

  // ── 2. Installations — Water Heater ──────────────────────────────────────
  {
    slug: 'water-heater-installation',
    title: 'Water Heater Replacement & Installation',
    serviceCategory: 'installations',
    serviceSlug: 'installations',
    industry: 'Residential Plumbing',
    businessType: 'home-services',
    location: 'Lakewood, CO',
    shortDescription: 'A 14-year-old water heater failed over a weekend. We replaced it the same day — new unit installed, tested, and up to code.',
    fullDescription: 'The homeowners woke up on a Saturday morning with no hot water. Their gas water heater, installed in 2010, had failed overnight. The unit showed heavy sediment buildup and corrosion at the inlet connections.',
    mainImage: P.electrical,
    galleryImages: [
      { url: P.tools,       alt: 'Supplies and fittings staged before water heater installation' },
      { url: P.plumbing,    alt: 'New water heater connections being completed during installation' },
      { url: P.construction,alt: 'Completed water heater installation with updated connections' },
    ],
    projectType: 'Appliance Installation',
    timeline: '1 day',
    status: 'Completed',
    year: 2025,
    clientType: 'Local Homeowner',
    servicesProvided: ['Old Unit Removal', 'Water Heater Installation', 'Supply Line Replacement', 'Code Compliance Check', 'System Test'],
    mainGoal: 'Restore hot water the same day with a properly installed, code-compliant unit.',
    challenge: 'The 14-year-old tank had been developing sediment buildup for years, reducing efficiency and accelerating internal corrosion. When it finally failed, the corroded inlet connections also needed replacement — a simple swap-out required more prep than expected.',
    solution: 'We drained and removed the old unit, replaced the corroded supply connections with new flexible lines, installed a new 50-gallon natural gas water heater, updated the drip pan, tested the pressure relief valve, confirmed the gas connection was tight, and ran a full functional test before leaving.',
    results: [
      'Hot water restored the same day as the call',
      'New unit installed to current code',
      'Updated supply connections and drip pan',
      'Pressure relief valve confirmed operational',
      'Old unit removed and hauled away',
    ],
    features: [
      'Old water heater draining and removal',
      'Disposal of old unit',
      'New 50-gallon gas water heater installation',
      'Braided supply line replacement',
      'Drip pan installation',
      'Pressure relief valve check',
      'Gas connection leak test',
      'Full operational test before sign-off',
    ],
    resultHighlight: 'Same-Day Install',
    filterTags: ['installations'],
    seoTitle: 'Water Heater Installation in Lakewood, CO',
    seoDescription: 'Water heater replacement in Lakewood — old unit removed, new 50-gallon gas water heater installed and tested the same day.',
    featured: false,
  },

  // ── 3. Installations — Ceiling Fans ──────────────────────────────────────
  {
    slug: 'ceiling-fan-installation',
    title: 'Ceiling Fan & Dimmer Switch Installation',
    serviceCategory: 'installations',
    serviceSlug: 'installations',
    industry: 'Residential Electrical',
    businessType: 'home-services',
    location: 'Arvada, CO',
    shortDescription: 'Three outdated ceiling fans replaced with modern units and three dimmer switches wired — one visit, clean installation.',
    fullDescription: 'The homeowners wanted to replace three original builder-grade ceiling fans with new units and add dimmer-compatible switches. The existing wiring lacked neutral wires at two of the switch locations, requiring updated switch boxes.',
    mainImage: P.electrical,
    galleryImages: [
      { url: P.interior, alt: 'Living room with new ceiling fan installed and functioning' },
      { url: P.tools,    alt: 'Electrical tools and components used during ceiling fan installation' },
      { url: P.painting, alt: 'Bedroom with updated ceiling fan and dimmer switch installed' },
    ],
    projectType: 'Electrical Installation',
    timeline: '1 day',
    status: 'Completed',
    year: 2024,
    clientType: 'Local Homeowner',
    servicesProvided: ['Ceiling Fan Replacement', 'Fan-Rated Box Installation', 'Dimmer Switch Wiring', 'Functional Testing'],
    mainGoal: 'Replace all three ceiling fans and add dimmer control in one clean visit.',
    challenge: 'Two of the three switch locations did not have the neutral wire required for smart-style dimmer switches. We used dimmer models compatible with the existing two-wire setup, avoiding the need to run new wire through finished walls.',
    solution: 'We removed the three old fans, installed new fan-rated ceiling boxes, hung and wired the new fan units, and installed three compatible dimmer switches. All switches were tested at multiple speeds and light levels before completion.',
    results: [
      'Three new fans installed and fully operational',
      'Dimmer switches functioning on all circuits',
      'No wall damage — compatible dimmers used with existing wiring',
      'Old fans removed and disposed of',
      'Completed in under 5 hours',
    ],
    features: [
      'Old ceiling fan removal and disposal (x3)',
      'Fan-rated ceiling box installation (x3)',
      'New ceiling fan installation and wiring (x3)',
      'Dimmer switch installation (x3)',
      'Compatibility check before parts were sourced',
      'Full operational test at all settings',
    ],
    resultHighlight: 'Installed & Tested',
    filterTags: ['installations'],
    seoTitle: 'Ceiling Fan Installation in Arvada, CO',
    seoDescription: 'Three ceiling fans and dimmer switches installed in Arvada — fan-rated boxes, compatible dimmer wiring, and full test in a single visit.',
    featured: false,
  },

  // ── 4. Inspections ────────────────────────────────────────────────────────
  {
    slug: 'pre-purchase-home-inspection',
    title: 'Pre-Purchase Home Inspection',
    serviceCategory: 'inspections',
    serviceSlug: 'inspections',
    industry: 'Residential Property',
    businessType: 'home-services',
    location: 'Denver, CO',
    shortDescription: 'Full pre-purchase inspection on a 1970s property. Detailed written report delivered within 24 hours — buyer used findings to negotiate at closing.',
    fullDescription: 'A first-time homebuyer needed an independent inspection on a 1970s-era ranch-style home before closing. The property had not been professionally inspected in years and had received several DIY improvements of unknown quality.',
    mainImage: P.houseExt,
    galleryImages: [
      { url: P.houseExt,     alt: 'Exterior of the home inspected for condition and drainage' },
      { url: P.construction, alt: 'Crawl space and foundation inspection in progress' },
      { url: P.tools,        alt: 'Inspection tools and documentation used during the home inspection' },
    ],
    projectType: 'Property Inspection',
    timeline: 'Half day',
    status: 'Completed',
    year: 2024,
    clientType: 'First-Time Homebuyer',
    servicesProvided: ['Exterior Inspection', 'Interior Inspection', 'Systems Assessment', 'Written Report with Photos'],
    mainGoal: 'Give the buyer a complete, unbiased picture of the property\'s condition before finalizing the purchase.',
    challenge: 'The property had multiple DIY improvements of unclear quality — a partially finished basement, an added bathroom, and updated electrical that appeared to have been done without permits. The buyer needed to understand the condition of these areas before committing.',
    solution: 'We completed a full inspection covering the roof, exterior, foundation, interior rooms, plumbing systems, electrical panel and visible wiring, HVAC, attic, and crawl space. We flagged the unpermitted work areas specifically and documented all findings with photos in a written report delivered the following morning.',
    results: [
      '14 items documented in total, 3 flagged as high priority',
      'Unpermitted bathroom addition clearly documented',
      'Electrical panel concerns identified and explained',
      'Buyer received the full report within 24 hours',
      'Buyer negotiated a price reduction based on the findings',
    ],
    features: [
      'Full roof condition assessment',
      'Foundation, grading, and drainage review',
      'Electrical panel and visible wiring inspection',
      'Plumbing walkthrough including water heater',
      'HVAC systems assessment',
      'Interior room-by-room inspection',
      'Attic and crawl space access and review',
      'Written report with 40+ photos',
      'Prioritized findings summary',
    ],
    resultHighlight: 'Full Report',
    filterTags: ['inspections'],
    seoTitle: 'Pre-Purchase Home Inspection in Denver, CO',
    seoDescription: 'Pre-purchase home inspection on a 1970s Denver property — full written report with photos delivered within 24 hours.',
    featured: true,
  },

  // ── 5. Remodeling — Bathroom ──────────────────────────────────────────────
  {
    slug: 'master-bathroom-remodel',
    title: 'Master Bathroom Remodel',
    serviceCategory: 'remodeling',
    serviceSlug: 'remodeling',
    industry: 'Residential Renovation',
    businessType: 'home-services',
    location: 'Aurora, CO',
    shortDescription: 'Full gut-remodel of a master bathroom — new tile, walk-in shower, double vanity, and lighting. Leaking shower pan permanently resolved.',
    fullDescription: 'A master bathroom last updated in the early 1990s was showing its age. The shower pan had developed a leak affecting the subfloor below, storage was inadequate, and the original tile and fixtures no longer matched the rest of the updated home.',
    mainImage: P.bathroom,
    galleryImages: [
      { url: P.bathroom,  alt: 'Completed master bathroom remodel with large-format tile and walk-in shower' },
      { url: P.interior,  alt: 'New double vanity and updated lighting in the remodeled master bathroom' },
      { url: P.construction, alt: 'Tile work in progress during the master bathroom remodel' },
    ],
    projectType: 'Bathroom Remodel',
    timeline: '2 weeks',
    status: 'Completed',
    year: 2025,
    clientType: 'Local Homeowner',
    servicesProvided: ['Full Demolition', 'Waterproofing', 'Tile Installation', 'Vanity & Fixture Installation', 'Lighting Update'],
    mainGoal: 'Transform an outdated bathroom into a clean, functional space that matches the updated aesthetic of the rest of the home and permanently resolves the shower leak.',
    challenge: 'The shower pan had a failed liner causing moisture to reach the subfloor — by the time we opened the walls, we found early-stage subfloor deterioration that needed to be addressed before any new work could begin. The tile was also adhered to a non-standard backing that required full removal.',
    solution: 'We performed a complete gut-remodel: full demolition to studs and subfloor, subfloor repair and replacement in the affected area, new cement board, modern waterproofing membrane, large-format floor and wall tile, a custom walk-in shower with a built-in niche, new double vanity with under-mount sinks, updated lighting, exhaust fan, and all new fixtures.',
    results: [
      'Shower leak permanently resolved — subfloor repaired and new waterproofing installed',
      'Full bathroom transformed with clean, modern finishes',
      'Double vanity added, significantly improving storage and usability',
      'New lighting improved the space throughout',
      'Project completed within the original 2-week timeline',
    ],
    features: [
      'Full demolition down to studs and subfloor',
      'Subfloor repair in moisture-damaged area',
      'Cement board and waterproofing membrane installation',
      'Large-format floor and wall tile installation',
      'Custom walk-in shower with built-in niche',
      'Double vanity with under-mount sinks',
      'New lighting and exhaust fan installation',
      'All new fixtures and hardware',
      'Daily cleanup throughout the project',
      'Final walkthrough with homeowner sign-off',
    ],
    resultHighlight: 'Complete Remodel',
    filterTags: ['remodeling'],
    seoTitle: 'Master Bathroom Remodel in Aurora, CO',
    seoDescription: 'Full master bathroom remodel in Aurora — gut renovation, new tile, walk-in shower, double vanity, and updated lighting. Leaking shower pan permanently resolved.',
    featured: true,
  },

  // ── 6. Remodeling — Kitchen ───────────────────────────────────────────────
  {
    slug: 'kitchen-renovation',
    title: 'Kitchen Renovation',
    serviceCategory: 'remodeling',
    serviceSlug: 'remodeling',
    industry: 'Residential Renovation',
    businessType: 'home-services',
    location: 'Westminster, CO',
    shortDescription: 'A full cosmetic kitchen renovation — cabinet refacing, quartz countertops, subway tile backsplash, and updated fixtures. Transformed without a full gut-remodel.',
    fullDescription: 'The kitchen had a solid layout and functioning cabinets, but 1980s laminate countertops, worn cabinet fronts, and no backsplash made it feel significantly behind the rest of the home. The homeowners wanted a transformed kitchen without the cost or disruption of a full tear-out.',
    mainImage: P.kitchen,
    galleryImages: [
      { url: P.kitchen,   alt: 'Renovated kitchen with new quartz countertops and subway tile backsplash' },
      { url: P.interior,  alt: 'Refaced kitchen cabinets with new hardware and under-cabinet lighting' },
      { url: P.painting,  alt: 'Kitchen detail showing new faucet and updated finish work' },
    ],
    projectType: 'Kitchen Renovation',
    timeline: '2 weeks',
    status: 'Completed',
    year: 2025,
    clientType: 'Local Homeowner',
    servicesProvided: ['Cabinet Refacing', 'Countertop Installation', 'Backsplash Tile', 'Fixture Replacement', 'Under-Cabinet Lighting'],
    mainGoal: 'Fully update the kitchen\'s appearance and feel without replacing the existing cabinet boxes — keeping costs reasonable while achieving a significant visual transformation.',
    challenge: 'The existing laminate countertops were in poor condition and the cabinet fronts were visibly worn, but the structural cabinet boxes were solid and the layout worked well. A full gut-remodel wasn\'t necessary or cost-effective for this situation.',
    solution: 'We refaced all cabinet boxes with new shaker-style doors and drawer fronts, installed quartz countertops, added a full subway tile backsplash, replaced the faucet and sink hardware, installed under-cabinet LED lighting, and replaced the range hood. The result was a fully updated look using the existing layout.',
    results: [
      'Kitchen appearance transformed entirely within the existing footprint',
      'Countertops, cabinet fronts, backsplash, and fixtures all updated',
      'Under-cabinet lighting added — significant functional improvement',
      'No structural demolition required — project completed in 2 weeks',
      'Kitchen now consistent with the updated aesthetic of the rest of the home',
    ],
    features: [
      'Cabinet box assessment and prep',
      'Full cabinet refacing with shaker-style doors and drawers',
      'New cabinet hardware throughout',
      'Quartz countertop fabrication and installation',
      'Full subway tile backsplash installation',
      'Kitchen faucet and hardware replacement',
      'Under-cabinet LED lighting installation',
      'Range hood replacement',
      'Final cleanup and touch-up',
    ],
    resultHighlight: 'Full Kitchen Update',
    filterTags: ['remodeling'],
    seoTitle: 'Kitchen Renovation in Westminster, CO',
    seoDescription: 'Kitchen renovation in Westminster — cabinet refacing, quartz countertops, subway tile backsplash, and updated fixtures. Full update without a gut-remodel.',
    featured: true,
  },

  // ── 7. Emergency Service ─────────────────────────────────────────────────
  {
    slug: 'burst-pipe-emergency-repair',
    title: 'Burst Pipe Emergency Repair',
    serviceCategory: 'emergency-service',
    serviceSlug: 'emergency-service',
    industry: 'Residential Plumbing',
    businessType: 'home-services',
    location: 'Denver, CO',
    shortDescription: 'Supply line burst behind the kitchen wall during freezing temperatures. We were on-site within the hour — water supply restored by mid-morning.',
    fullDescription: 'A supply line behind the kitchen wall froze and burst overnight during a cold snap. The homeowner discovered water flooding the kitchen cabinet and spreading across the floor at 6:30 AM and called our emergency line immediately.',
    mainImage: P.plumbing,
    galleryImages: [
      { url: P.tools,        alt: 'Emergency repair tools and materials staged for burst pipe repair' },
      { url: P.plumbing,     alt: 'Burst copper pipe section accessed through kitchen wall during repair' },
      { url: P.construction, alt: 'Wall access patched and pipe repair completed — water supply restored' },
    ],
    projectType: 'Emergency Plumbing',
    timeline: 'Same day',
    status: 'Completed',
    year: 2024,
    clientType: 'Local Homeowner',
    servicesProvided: ['Emergency Dispatch', 'Burst Pipe Repair', 'Wall Access & Patch', 'Pressure Test', 'Flood Cleanup Guidance'],
    mainGoal: 'Restore water supply as quickly as possible and contain the water damage before it spread further.',
    challenge: 'The pipe was inside the wall behind the kitchen cabinets, requiring careful access to avoid damaging the cabinets unnecessarily. The burst had been running long enough to saturate the base of the cabinet and begin spreading under the vinyl floor.',
    solution: 'We arrived within 45 minutes of the call. We confirmed the main was shut off, cut careful access through the drywall behind the affected cabinet, replaced the burst copper section with a new run using push-fit fittings, patched the wall, and ran a full pressure test. We also documented the water damage extent and gave the homeowner clear guidance on drying steps.',
    results: [
      'Water supply fully restored within 3 hours of the initial call',
      'Burst section replaced with new copper and push-fit fittings',
      'Water damage contained before spreading to adjacent rooms',
      'Wall patched cleanly — minimal visible repair',
      'Homeowner informed on drying and next steps',
    ],
    features: [
      '24/7 emergency dispatch',
      'Rapid on-site assessment',
      'Main water supply confirmation and isolation',
      'Controlled wall access to reach burst pipe',
      'Burst copper pipe section replacement',
      'Wall patch and finish',
      'Full pressure test before sign-off',
      'Water damage documentation',
    ],
    resultHighlight: 'Emergency Response',
    filterTags: ['emergency-service'],
    seoTitle: 'Emergency Burst Pipe Repair in Denver, CO',
    seoDescription: 'Emergency burst pipe repair in Denver — on-site within an hour, water supply restored same morning, wall patched and pressure tested.',
    featured: false,
  },

  // ── 8. Maintenance Plans ─────────────────────────────────────────────────
  {
    slug: 'annual-home-maintenance-plan',
    title: 'Annual Home Maintenance Plan',
    serviceCategory: 'maintenance-plans',
    serviceSlug: 'maintenance-plans',
    industry: 'Residential Maintenance',
    businessType: 'home-services',
    location: 'Thornton, CO',
    shortDescription: 'A 20-year-old home enrolled in an annual maintenance plan. First visit resolved 11 deferred items — HVAC, water heater, windows, doors, and more.',
    fullDescription: 'The homeowners had lived in their 20-year-old property for eight years without a structured maintenance schedule. Several systems were overdue for service and a number of small but impactful issues had built up unaddressed.',
    mainImage: P.tools,
    galleryImages: [
      { url: P.tools,        alt: 'Maintenance tools and checklist used during annual home maintenance visit' },
      { url: P.electrical,   alt: 'HVAC filter service and system check during scheduled maintenance visit' },
      { url: P.construction, alt: 'Exterior weatherstripping and drainage inspection during annual maintenance' },
    ],
    projectType: 'Maintenance Plan',
    timeline: 'Ongoing',
    status: 'Active',
    year: 2024,
    clientType: 'Local Homeowner',
    servicesProvided: ['Full Systems Inspection', 'HVAC Filter Service', 'Water Heater Maintenance', 'Weatherstripping Check', 'Minor Repairs', 'Written Summary'],
    mainGoal: 'Establish a consistent maintenance schedule to catch issues early, extend system life, and prevent the kind of deferred-maintenance buildup the home had experienced.',
    challenge: 'The home had not had a professional maintenance visit in years. Multiple small issues had accumulated — a worn water heater anode rod, a dirty HVAC filter, deteriorating caulk around three windows, two sticking exterior doors, and a slow-draining laundry sink.',
    solution: 'We enrolled the property in a bi-annual maintenance plan. During the first visit, we completed a full systems inspection, replaced the HVAC filter, serviced the water heater anode rod, re-caulked three window frames, planed and adjusted two sticking doors, cleared the laundry drain, and delivered a written summary of all findings and recommendations.',
    results: [
      '11 items addressed or documented during the first visit',
      'HVAC system confirmed operational — filter replaced',
      'Water heater anode rod serviced — unit life extended',
      'Three window frames re-caulked against air and water infiltration',
      'Written maintenance record established for the property',
    ],
    features: [
      'Full multi-system inspection checklist',
      'HVAC filter replacement',
      'Water heater anode rod service',
      'Window caulking repair (x3)',
      'Exterior door adjustment (x2)',
      'Laundry drain clearing',
      'Exterior and drainage walkthrough',
      'Written visit summary with photos',
      'Priority scheduling for any repair follow-ups',
    ],
    resultHighlight: 'Ongoing Care',
    filterTags: ['maintenance-plans'],
    seoTitle: 'Annual Home Maintenance Plan in Thornton, CO',
    seoDescription: 'Annual home maintenance plan in Thornton — full systems inspection, 11 items addressed on the first visit, written summary delivered.',
    featured: false,
  },

];

// ── Helpers ───────────────────────────────────────────────────────────────────

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Homepage: 3 most recently completed projects sorted by year desc. */
export function getRecentProjects(limit = 3): ProjectData[] {
  return [...projects].sort((a, b) => b.year - a.year).slice(0, limit);
}

/** Fallback used inside getRelatedProjects. */
export function getFeaturedProjects(limit = 3): ProjectData[] {
  return projects.filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProjects(current: ProjectData, limit = 3): ProjectData[] {
  const others = projects.filter((p) => p.slug !== current.slug);

  const byService  = others.filter((p) => p.serviceCategory === current.serviceCategory);
  const byBusiness = others.filter(
    (p) => p.businessType === current.businessType && !byService.find((s) => s.slug === p.slug),
  );

  return [...byService, ...byBusiness].slice(0, limit);
}

export function getProjectsByServiceSlug(serviceSlug: string, limit?: number): ProjectData[] {
  const matched = projects.filter((p) => p.serviceSlug === serviceSlug);
  return limit ? matched.slice(0, limit) : matched;
}

export function getProjectsByCategory(category: string, limit?: number): ProjectData[] {
  const matched = projects.filter((p) => p.filterTags.includes(category));
  return limit ? matched.slice(0, limit) : matched;
}
