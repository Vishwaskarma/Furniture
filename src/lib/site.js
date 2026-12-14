// src/lib/site.js
// ONE place for every business fact used across the site (UI + SEO + schema).
// Edit here and the whole website updates consistently.

export const SITE = {
  name: 'Vishwakarma Carpenter',
  owner: 'Dinesh Vishwakarma',
  url: 'https://www.vishwakarmacarpenter.shop',
  phone: '+918169541472',
  phoneDisplay: '+91 81695 41472',
  phone2: '+918983481025',
  phone2Display: '+91 89834 81025',
  email: 'dineshkvish662@gmail.com',
  whatsapp: '918169541472',
  yearsExperience: '32+',
  coverage: 'Virar to Churchgate',
  homesDone: '1,200+',
  address: {
    street: 'Dhaniv Baug, Ganesh Nagar, Nallasopara East',
    locality: 'Vasai Virar',
    region: 'Maharashtra',
    postalCode: '401209',
    country: 'IN',
  },
  geo: { lat: 19.437723, lng: 72.861581 },
  hours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '19:00' },
  social: {
    facebook: 'https://www.facebook.com/vishwakarmacarpenter',
    instagram: 'https://www.instagram.com/vishwakarmacarpenter',
    // TODO: paste your real Google Business Profile link here (Google Maps → Share → Copy link)
    googleBusiness: '',
  },
  ogImage: '/sliderImages/furniture.png',
};

export const waLink = (text = 'Hi, I need a carpenter. Please share a free quote.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const SERVICES = [
  {
    slug: 'wardrobe-carpenter',
    title: 'Wardrobe Carpenter',
    short: 'Sliding, hinged & walk-in wardrobes made to your exact wall size.',
    image: '/wardrobe/wardrobe1.png',
    h1: 'Custom Wardrobe Carpenter',
    intro:
      'Our wardrobe carpenters build sliding, hinged and walk-in wardrobes that use every inch of your wall, with soft-close fittings, loft storage and finishes that match your bedroom.',
    points: ['Sliding & hinged wardrobes', 'Walk-in closets & lofts', 'Soft-close drawers & hardware', 'Laminate, veneer & acrylic finishes'],
    faqs: [
      ['How long does a custom wardrobe take?', 'Most wardrobes are ready and installed within 2–3 weeks of design approval and site measurement.'],
      ['Can you make a wardrobe for a small bedroom?', 'Yes. Custom-built wardrobes are ideal for small rooms because they are cut to your exact wall, alcove and ceiling height.'],
    ],
  },
  {
    slug: 'modular-kitchen-carpenter',
    title: 'Modular Kitchen Carpenter',
    short: 'L-shape, U-shape, parallel & straight kitchens with smart storage.',
    image: '/gallaryImg/kitchen.jpg',
    h1: 'Modular Kitchen Carpenter',
    intro:
      'From compact flats to large homes, we design and build modular kitchens with durable carcasses, soft-close channels, tall units, corner solutions and easy-clean finishes.',
    points: ['L-shape, U-shape, parallel & straight', 'Waterproof plywood carcass options', 'Tall units, pull-outs & corner storage', 'Chimney, hob & appliance cut-outs'],
    faqs: [
      ['Which material is best for a modular kitchen?', 'Waterproof (BWP/marine) plywood with laminate or acrylic shutters is the most reliable choice for Mumbai’s humidity.'],
      ['Do you handle measurement and installation?', 'Yes — free site visit, measurement, workshop manufacturing and on-site installation, all by our own team.'],
    ],
  },
  {
    slug: 'bed-carpenter',
    title: 'Bed & Bedroom Carpenter',
    short: 'Storage beds, teak king beds and complete bedroom sets.',
    image: '/bed/Bed.jpeg',
    h1: 'Custom Bed Carpenter',
    intro:
      'We craft solid-wood and plywood beds in any size — hydraulic storage, box storage, upholstered headboards and matching side tables — built to fit your room.',
    points: ['King, queen & single beds', 'Hydraulic & box storage', 'Upholstered headboards', 'Matching side tables & dressers'],
    faqs: [
      ['Can I get a bed with storage?', 'Yes. Hydraulic-lift and drawer storage beds are among our most requested designs.'],
      ['Which wood do you use for beds?', 'Teak, sheesham and quality plywood — we guide you on the best option for your budget.'],
    ],
  },
  {
    slug: 'tv-unit-carpenter',
    title: 'TV Unit Carpenter',
    short: 'Wall-mounted & floor TV units with hidden wiring and storage.',
    image: '/tvunit/tvunit.png',
    h1: 'TV Unit Carpenter',
    intro:
      'Modern TV units with concealed wiring, display niches, closed storage and LED profile lighting — designed around your TV size and living-room layout.',
    points: ['Wall-mounted & floor units', 'Concealed wiring & cable routing', 'Display shelves & LED profiles', 'Fluted, veneer & laminate panels'],
    faqs: [
      ['Can you hide the TV wires?', 'Yes, we plan cable routing inside the panel so no wires are visible.'],
    ],
  },
  {
    slug: 'dining-table-carpenter',
    title: 'Dining Table Carpenter',
    short: 'Solid-wood dining sets, centre tables and study tables.',
    image: '/gallaryImg/dining.jpg',
    h1: 'Dining Table Carpenter',
    intro:
      'Handcrafted dining tables, centre tables and study tables in oak, teak and sheesham — sized for your family and finished to last for decades.',
    points: ['4, 6 & 8-seater dining sets', 'Glass-top & wood centre tables', 'Study & computer tables', 'Custom sizes & finishes'],
    faqs: [
      ['Can the dining table be made to my size?', 'Absolutely. We build to your room dimensions and seating needs.'],
    ],
  },
  {
    slug: 'pooja-mandir-carpenter',
    title: 'Pooja Mandir Carpenter',
    short: 'Traditional carved sheesham & teak home temples.',
    image: '/gallaryImg/mandir.jpg',
    h1: 'Pooja Mandir Carpenter',
    intro:
      'Hand-carved home mandirs in sheesham and teak, wall-mounted or floor-standing, with shelves, drawers, bell-hooks and warm lighting.',
    points: ['Wall-mounted & floor mandirs', 'Hand-carved traditional designs', 'Storage drawers & shelves', 'Integrated lighting'],
    faqs: [
      ['Can you make a mandir for a small flat?', 'Yes, compact wall-mounted mandirs are designed to fit even small apartments.'],
    ],
  },
  {
    slug: 'main-door-carpenter',
    title: 'Main Door Carpenter',
    short: 'Teak & sheesham main doors, frames and windows.',
    image: '/sliderImages/furniture.png',
    h1: 'Main Door Carpenter',
    intro:
      'Strong, elegant teak and sheesham doors with frames and windows — carved, flush or panelled — installed with precise finishing.',
    points: ['Teak & sheesham main doors', 'Door frames & windows', 'Carved & flush designs', 'Installation & polishing'],
    faqs: [
      ['Do you supply the door frame too?', 'Yes — frame, shutter, fittings and installation are all included in our work.'],
    ],
  },
  {
    slug: 'furniture-repair-carpenter',
    title: 'Furniture Repair & Polish',
    short: 'Repair, re-polish and restoration of old furniture.',
    image: '/sliderImages/Bed.jpg',
    h1: 'Furniture Repair Carpenter',
    intro:
      'Give old furniture a second life: structural repair, re-polishing, new hardware and refinishing for beds, sofas, tables and wardrobes.',
    points: ['Wood repair & re-polish', 'Sofa frame repair', 'Hardware & hinge replacement', 'Antique restoration'],
    faqs: [
      ['Can old furniture be restored?', 'In most cases yes — we inspect it during a free visit and tell you honestly whether repair is worthwhile.'],
    ],
  },
];

// Zones (used to group areas on the site). Order of WESTERN_LINE = real station order Virar → Churchgate,
// which is used for "nearby areas" internal links on every location page.
export const ZONES = {
  'vasai-virar': 'Vasai-Virar & Nallasopara',
  'mira-bhayandar': 'Mira-Bhayandar',
  western: 'Western Suburbs',
  south: 'South Mumbai (to Churchgate)',
  central: 'Central & Harbour Mumbai',
  beyond: 'Thane & Navi Mumbai',
};

export const WESTERN_LINE = [
  'virar', 'nalla-sopara', 'vasai-virar', 'naigaon', 'bhayander', 'mira-road', 'dahisar', 'borivali', 'kandivali',
  'malad', 'goregaon', 'jogeshwari', 'andheri', 'vile-parle', 'santacruz', 'khar', 'bandra', 'mahim', 'dadar',
  'prabhadevi', 'lower-parel', 'mahalaxmi', 'mumbai-central', 'grant-road', 'charni-road', 'marine-lines', 'churchgate',
];

// homes = a short, true-to-area note on the kind of homes there, so every area page has its own useful content.
export const LOCATIONS = {
  mumbai: { name: 'Mumbai', zone: 'western', hub: true, blurb: 'We serve all of Mumbai — from Virar to Churchgate on the Western line, plus Central, Harbour, Thane and Navi Mumbai.', homes: 'From compact 1 BHK flats to large apartments and bungalows, we build furniture that suits Mumbai’s space and humidity.' },

  // Vasai-Virar & Nallasopara (home turf)
  virar: { name: 'Virar', zone: 'vasai-virar', home: true, blurb: 'Quick site visits across Virar East and West for wardrobes, kitchens and full-home carpentry.', homes: 'Virar has many new 1 and 2 BHK flats where space-saving wardrobes and modular kitchens make the biggest difference.' },
  'nalla-sopara': { name: 'Nallasopara', zone: 'vasai-virar', home: true, blurb: 'Our workshop is in Nallasopara East, so site visits, delivery and after-service are fastest for you.', homes: 'Whether it is a chawl-to-flat upgrade or a new society flat, we build to your exact measurements.' },
  'vasai-virar': { name: 'Vasai', zone: 'vasai-virar', home: true, blurb: 'We serve Vasai Road, Vasai East and Vasai West with on-time installation by our own team.', homes: 'Vasai’s mix of independent houses and apartments suits custom wardrobes, mandirs and TV units.' },
  naigaon: { name: 'Naigaon', zone: 'vasai-virar', home: true, blurb: 'Custom furniture and modular kitchens for Naigaon East and West homes and new buildings.', homes: 'Naigaon’s growing townships need smart storage — loft wardrobes and kitchen cabinets are our most-requested work.' },

  // Mira-Bhayandar
  bhayander: { name: 'Bhayander', zone: 'mira-bhayandar', blurb: 'Experienced carpenter for Bhayander East and West homes.', homes: 'Bhayander flats are ideal for sliding wardrobes, TV units and compact modular kitchens.' },
  'mira-road': { name: 'Mira Road', zone: 'mira-bhayandar', blurb: 'Wardrobes, TV units and modular kitchens for Mira Road flats and societies.', homes: 'Mira Road’s large housing societies mean many similar layouts — we plan storage that fits them perfectly.' },

  // Western suburbs
  dahisar: { name: 'Dahisar', zone: 'western', blurb: 'Custom carpentry for Dahisar apartments, from single pieces to full interiors.', homes: 'Dahisar East and West flats benefit from made-to-measure wardrobes and kitchen storage.' },
  borivali: { name: 'Borivali', zone: 'western', blurb: 'Professional carpentry and interior woodwork for Borivali East and West.', homes: 'From Borivali’s older buildings to new towers, we adapt furniture to every layout.' },
  kandivali: { name: 'Kandivali', zone: 'western', blurb: 'Space-saving wardrobes, kitchens and TV units for Kandivali homes.', homes: 'Kandivali’s Thakur Village and Charkop style high-rise flats suit full-height wardrobes and modular kitchens.' },
  malad: { name: 'Malad', zone: 'western', blurb: 'Reliable carpenter in Malad for custom furniture and renovations.', homes: 'Malad’s mix of old and new buildings means renovations, kitchen makeovers and fresh wardrobes are common.' },
  goregaon: { name: 'Goregaon', zone: 'western', blurb: 'Modular kitchens, wardrobes and beds built for Goregaon flats.', homes: 'Goregaon’s apartments are perfect for storage beds and built-in wardrobes that free up floor space.' },
  jogeshwari: { name: 'Jogeshwari', zone: 'western', blurb: 'Affordable, high-quality carpentry services in Jogeshwari.', homes: 'Jogeshwari homes often need clever storage — loft cabinets, box beds and compact kitchens.' },
  andheri: { name: 'Andheri', zone: 'western', blurb: 'Custom furniture and interior carpentry across Andheri East and West.', homes: 'Andheri’s rental and owned flats alike benefit from modular, easy-to-install furniture.' },
  'vile-parle': { name: 'Vile Parle', zone: 'western', blurb: 'Quality custom carpentry for Vile Parle East and West homes.', homes: 'Vile Parle’s well-established buildings are great for restoration, re-polish and new built-ins.' },
  santacruz: { name: 'Santacruz', zone: 'western', blurb: 'Custom wardrobes, kitchens and furniture for Santacruz East and West.', homes: 'Santacruz apartments suit sleek wardrobes, wall-mounted TV units and modular kitchens.' },
  khar: { name: 'Khar', zone: 'western', blurb: 'Premium made-to-measure carpentry for Khar homes.', homes: 'Khar’s stylish apartments call for refined veneer and laminate finishes and precise fitting.' },
  bandra: { name: 'Bandra', zone: 'western', blurb: 'Premium custom furniture and woodwork for Bandra homes.', homes: 'From Bandra’s heritage homes to modern towers, we build and restore furniture with care.' },
  mahim: { name: 'Mahim', zone: 'western', blurb: 'Custom carpentry and furniture repair for Mahim homes.', homes: 'Mahim’s compact homes benefit from space-saving beds, wardrobes and kitchens.' },
  juhu: { name: 'Juhu', zone: 'western', blurb: 'Bespoke wardrobes, kitchens and furniture for Juhu residences.', homes: 'Juhu’s sea-facing homes need moisture-resistant materials, which we recommend and use.' },

  // South Mumbai (Dadar → Churchgate)
  dadar: { name: 'Dadar', zone: 'south', blurb: 'Custom furniture and carpentry for Dadar homes and offices.', homes: 'Dadar’s older buildings and compact flats are ideal for custom storage and restoration work.' },
  prabhadevi: { name: 'Prabhadevi', zone: 'south', blurb: 'Custom carpentry for Prabhadevi apartments.', homes: 'Prabhadevi’s apartments suit premium built-in wardrobes and modular kitchens.' },
  'lower-parel': { name: 'Lower Parel', zone: 'south', blurb: 'Modern custom furniture for Lower Parel high-rises.', homes: 'Lower Parel’s towers and converted mill spaces suit sleek, contemporary furniture.' },
  worli: { name: 'Worli', zone: 'south', blurb: 'Premium made-to-measure furniture for Worli apartments.', homes: 'Worli’s premium apartments need precise, high-finish carpentry.' },
  mahalaxmi: { name: 'Mahalaxmi', zone: 'south', blurb: 'Custom wardrobes, kitchens and furniture for Mahalaxmi homes.', homes: 'Mahalaxmi flats suit made-to-measure wardrobes and storage-rich kitchens.' },
  'mumbai-central': { name: 'Mumbai Central', zone: 'south', blurb: 'Reliable carpentry services around Mumbai Central.', homes: 'Dense, compact buildings here are perfect for space-saving, multi-purpose furniture.' },
  'grant-road': { name: 'Grant Road', zone: 'south', blurb: 'Custom furniture and repair carpentry in Grant Road.', homes: 'Grant Road’s older buildings often need careful restoration and tailor-made storage.' },
  'charni-road': { name: 'Charni Road', zone: 'south', blurb: 'Custom carpentry for Charni Road homes.', homes: 'Charni Road’s heritage flats benefit from restoration and bespoke wooden furniture.' },
  'marine-lines': { name: 'Marine Lines', zone: 'south', blurb: 'Custom furniture and woodwork around Marine Lines.', homes: 'Marine Lines’ classic buildings are ideal for refined woodwork and polishing.' },
  churchgate: { name: 'Churchgate', zone: 'south', blurb: 'Custom furniture and interior carpentry up to Churchgate.', homes: 'Churchgate’s apartments and offices benefit from precise, premium-finish carpentry.' },
  colaba: { name: 'Colaba', zone: 'south', blurb: 'Custom carpentry and furniture for Colaba homes.', homes: 'Colaba’s heritage and sea-facing homes need durable, moisture-aware woodwork.' },

  // Central & Harbour
  powai: { name: 'Powai', zone: 'central', blurb: 'Modern custom furniture and kitchens for Powai high-rises.', homes: 'Powai’s lakeside towers suit modular kitchens, wardrobes and designer TV units.' },
  ghatkopar: { name: 'Ghatkopar', zone: 'central', blurb: 'Custom carpentry for Ghatkopar East and West homes.', homes: 'Ghatkopar’s flats are well suited to storage beds and built-in wardrobes.' },
  kurla: { name: 'Kurla', zone: 'central', blurb: 'Reliable carpentry and furniture work in Kurla.', homes: 'Kurla’s compact homes benefit from space-saving custom furniture.' },
  chembur: { name: 'Chembur', zone: 'central', blurb: 'Custom wardrobes, kitchens and furniture for Chembur homes.', homes: 'Chembur’s mix of bungalows and apartments suits both classic wood and modern laminate work.' },
  mulund: { name: 'Mulund', zone: 'central', blurb: 'Quality custom carpentry for Mulund East and West.', homes: 'Mulund’s spacious apartments suit full-home interiors and modular kitchens.' },

  // Thane & Navi Mumbai
  thane: { name: 'Thane', zone: 'beyond', blurb: 'Complete carpentry solutions for Thane flats and bungalows.', homes: 'Thane’s large township flats suit full-home woodwork, wardrobes and kitchens.' },
  'navi-mumbai': { name: 'Navi Mumbai', zone: 'beyond', blurb: 'Custom furniture and carpentry across Navi Mumbai.', homes: 'Navi Mumbai’s planned nodes have spacious flats ideal for custom built-ins.' },
};

export const PROJECTS = {
  dining: { title: 'Royal Oak Dining', img: '/gallaryImg/dining.jpg', description: 'Handcrafted royal oak dining table with intricate details, built by Vishwakarma Carpenter.' },
  mandir: { title: 'Sheesham Mandir', img: '/gallaryImg/mandir.jpg', description: 'Traditional sheesham wood pooja mandir with brass fittings, custom-built for a home.' },
  center: { title: 'Wood Center Table', img: '/gallaryImg/center_table.jpg', description: 'Elegant wooden center table with glass top, custom carpentry work.' },
  bed: { title: 'Teak King Bed', img: '/gallaryImg/bed.jpg', description: 'Solid teak king-size bed with storage, handcrafted by our expert carpenters.' },
  sofa: { title: 'L-Shape Sofa Set', img: '/gallaryImg/sofa.jpg', description: 'Modern L-shaped wooden sofa set with premium upholstery, made to order.' },
  kitchen: { title: 'Modular Kitchen', img: '/gallaryImg/kitchen.jpg', description: 'Custom modular kitchen with smart storage, designed and built for a home.' },
};

export const HOME_FAQS = [
  ['Who is the best carpenter near me in Mumbai, Vasai Virar & Nallasopara?', 'Vishwakarma Carpenter has 32+ years of experience building custom wardrobes, modular kitchens, beds, tables, TV units and doors across Mumbai and Vasai-Virar. Call +91 81695 41472 for a free site visit.'],
  ['Do you work from Virar to Churchgate?', 'Yes. We serve every Western Line area from Virar, Nallasopara, Vasai and Bhayander through Borivali, Andheri, Bandra and Dadar up to Churchgate — plus Thane, Navi Mumbai and Central/Harbour Mumbai.'],
  ['How much does a carpenter charge in Mumbai?', 'Cost depends on material, size and design. Plywood with laminate is the most economical; veneer, teak and sheesham cost more. We give a free site visit and a clear written quote — no hidden charges.'],
  ['What furniture can a carpenter make?', 'Wardrobes, modular kitchens, beds, dining and centre tables, TV units, sofas, pooja mandirs, doors, windows, study tables and any custom wooden furniture.'],
  ['How long does custom furniture take?', 'Most projects are delivered and installed in about 21 days after design approval, depending on the size of the work.'],
  ['What is the best wood for Mumbai homes?', 'Because of Mumbai’s humidity, BWP/marine plywood with laminate or veneer is a very reliable choice; teak and sheesham are premium solid-wood options. We guide you on the right material for your budget.'],
  ['Do you offer a free site visit and quote?', 'Yes. Site visit, measurement and quotation are free. Call or WhatsApp to book a visit in your area.'],
];
