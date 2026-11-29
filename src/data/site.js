import { Ship, Plane, FileCheck2, Truck, Warehouse, PackageOpen } from 'lucide-react'

export const company = {
  name: 'Blessings Global Logistics',
  legal: 'Blessings Global Logistics Pvt Ltd',
  short: 'BGL',
  email: 'blessingsgloballogistics@gmail.com',
  phone: '+91 88109 82740',
  phoneRaw: '+918810982740',
  whatsapp: '918810982740',
  gstin: '09AAPCB0895E1ZD',
  founded: 2026,
  headOffice: 'A-206, Chander Vihar, IP Extension, Patparganj, New Delhi – 110092',
  branchOffice: 'Gauriganj, Amethi, Uttar Pradesh – 227409',
  directors: [
    { name: 'Ankit Tiwari', role: 'Director', state: 'Delhi' },
    { name: 'Kalyani Tripathi', role: 'Director', state: 'Uttar Pradesh' },
  ],
}

export const waLink = (text) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`

export const mailLink = (subject, body) =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export const services = [
  {
    slug: 'sea-freight',
    image: '/images/sea-freight.jpg',
    thumb: '/images/sea-freight-sm.jpg',
    icon: Ship,
    title: 'Sea Freight',
    short: 'FCL and LCL ocean shipping on every major trade lane, with booking, documents and port handling taken care of.',
    headline: 'Ocean freight that keeps your trade moving',
    tagline: 'FCL · LCL · Reefer · Project cargo',
    intro: [
      'Sea freight is still the most economical way to move volume across borders, and the difference between a good and a bad shipment usually comes down to planning. BGL handles the whole ocean cycle for exporters and importers: rate comparison, container booking, stuffing supervision, documentation, port formalities and delivery at the other end.',
      'We book space with established shipping lines and NVOCCs out of Nhava Sheva (JNPT), Mundra, Chennai and the inland container depots serving North India, including ICD Tughlakabad and ICD Dadri. Whether you ship one pallet in a consolidated box or a weekly run of full containers, you get one point of contact and a clear schedule.',
    ],
    features: [
      'Full Container Load (20′, 40′, 40′ HC)',
      'Less than Container Load consolidation',
      'Reefer containers for temperature-sensitive cargo',
      'Open-top and flat-rack for over-dimensional cargo',
      'Bill of Lading, packing list and certificate of origin support',
      'Door-to-port, port-to-port and door-to-door options',
    ],
    lanes: ['Middle East', 'Europe', 'North America', 'South-East Asia', 'Africa', 'Far East'],
  },
  {
    slug: 'air-freight',
    image: '/images/air-freight.jpg',
    thumb: '/images/air-freight-sm.jpg',
    icon: Plane,
    title: 'Air Freight',
    short: 'Express and consolidated air cargo for time-critical shipments, booked on reliable carriers worldwide.',
    headline: 'When the deadline is fixed, fly it',
    tagline: 'Express · Consolidated · Charter · DG',
    intro: [
      'Air freight is for the shipments that cannot wait: production spares, samples, pharma, high-value electronics and seasonal goods. BGL books uplift on passenger and freighter carriers, compares routings to balance cost and speed, and tracks the cargo from acceptance to arrival.',
      'Our team prepares the air waybill, coordinates export clearance at the air cargo terminal and arranges pickup and delivery so your consignment moves door to door without hand-off gaps. We work out of IGI Airport Delhi and connect through Mumbai, Bengaluru, Chennai and Hyderabad.',
    ],
    features: [
      'Next-flight-out express service',
      'Consolidated air cargo for lower cost per kg',
      'Dangerous goods handled to IATA DGR',
      'Perishables and pharma with cold-chain coordination',
      'Air waybill and airline documentation',
      'Pickup and final-mile delivery at both ends',
    ],
    lanes: ['Dubai & GCC', 'Europe', 'USA & Canada', 'Singapore', 'China & Hong Kong', 'Africa'],
  },
  {
    slug: 'customs-clearance',
    image: '/images/customs-clearance.jpg',
    thumb: '/images/customs-clearance-sm.jpg',
    icon: FileCheck2,
    title: 'Customs Clearance',
    short: 'Accurate, compliant import and export clearance so your cargo is released without avoidable delays.',
    headline: 'Clearance done right the first time',
    tagline: 'Import · Export · Classification · Duty',
    intro: [
      'Most delays at the border come from paperwork: a wrong HS code, a missing licence or a mismatch between invoice and packing list. BGL checks documents before the cargo arrives, so problems get fixed at your desk and not at the port.',
      'We file Bills of Entry and Shipping Bills on ICEGATE, work out the duty before you pay it, coordinate examinations with customs officers and get release orders issued promptly. Our filings follow the rules set by CBIC and the DGFT foreign trade policy, and we keep you informed when those rules change.',
    ],
    features: [
      'HS code classification and duty estimation',
      'Bill of Entry and Shipping Bill filing',
      'Examination and assessment coordination',
      'IEC, AD code and ICEGATE registration support',
      'Export incentive and GST refund documentation (LUT / Bond)',
      'Clearance at seaports, airports and ICDs',
    ],
    lanes: ['JNPT / Nhava Sheva', 'Mundra', 'IGI Air Cargo Delhi', 'ICD Tughlakabad', 'ICD Dadri', 'Chennai'],
  },
  {
    slug: 'inland-transportation',
    image: '/images/inland-transportation.jpg',
    thumb: '/images/inland-transportation-sm.jpg',
    icon: Truck,
    title: 'Inland Transportation',
    short: 'Pan-India road freight, FTL and part loads, connecting ports, factories, warehouses and customers.',
    headline: 'Road freight across India, on schedule',
    tagline: 'FTL · PTL · Container haulage · Last mile',
    intro: [
      'Getting cargo to and from the port is often where time and money leak away. BGL arranges container haulage, full truck loads and part loads across India, with vehicles matched to your cargo, whether that is an open body, a closed container, a trailer or a refrigerated truck.',
      'Every movement is planned for route, permits and loading time, and drivers share live location so you know where your goods are. From Delhi NCR and Uttar Pradesh we cover the major industrial corridors to the western and southern ports and every metro in between.',
    ],
    features: [
      'Full Truck Load (FTL) and Part Truck Load (PTL)',
      'Port and ICD container haulage',
      'GPS-tracked vehicles with live updates',
      'Over-dimensional and heavy machinery movement',
      'E-way bill and transit documentation',
      'First-mile pickup and last-mile delivery',
    ],
    lanes: ['Delhi NCR', 'Uttar Pradesh', 'Punjab & Haryana', 'Gujarat', 'Maharashtra', 'South India'],
  },
  {
    slug: 'warehousing',
    image: '/images/warehousing.jpg',
    thumb: '/images/warehousing-sm.jpg',
    icon: Warehouse,
    title: 'Warehousing',
    short: 'Secure storage, inventory control and order fulfilment that scale up or down with your business.',
    headline: 'Storage that works as hard as you do',
    tagline: 'Storage · Fulfilment · Bonded · Value-added',
    intro: [
      'A good warehouse is more than a roof. BGL arranges secure, well-managed storage near the major consumption and port hubs, with inventory recorded on receipt and stock visibility available whenever you need it.',
      'Use us for short-term buffer storage while cargo waits for clearance, or as a long-term distribution point for B2B and e-commerce orders. Pick-and-pack, kitting, labelling and returns handling are added only where you need them, so you pay for what you use.',
    ],
    features: [
      'Short-term and long-term storage contracts',
      'Inventory management and stock reporting',
      'Pick, pack, kitting and labelling',
      'Bonded warehousing for duty-deferred cargo',
      'Cross-docking and consolidation',
      'Reverse logistics and returns handling',
    ],
    lanes: ['Delhi NCR', 'Lucknow', 'Mumbai', 'Ahmedabad', 'Kolkata', 'Bengaluru'],
  },
  {
    slug: 'packers-movers',
    image: '/images/packers-movers.jpg',
    thumb: '/images/packers-movers-sm.jpg',
    icon: PackageOpen,
    title: 'Packers & Movers',
    short: 'Careful packing and relocation for homes, offices and industrial units, within India and abroad.',
    headline: 'Relocation without the stress',
    tagline: 'Household · Office · Industrial · International',
    intro: [
      'Moving a home or an office means trusting someone with things that matter. BGL surveys your goods, recommends the right packing materials and plans the move so that everything arrives the way it left.',
      'Our crews pack fragile items with multi-layer protection, label every carton and load vehicles to prevent shifting in transit. For international relocations we also handle the customs paperwork for personal effects and coordinate delivery at destination.',
    ],
    features: [
      'Pre-move survey and fixed quotation',
      'Multi-layer packing for fragile and high-value items',
      'Household, office and plant relocation',
      'Vehicle and two-wheeler transport',
      'Storage-in-transit when dates do not align',
      'International moves with customs support',
    ],
    lanes: ['Intra-city', 'Inter-city', 'Pan-India', 'International'],
  },
]

export const process = [
  {
    step: '01',
    title: 'Enquiry & Planning',
    text: 'Share your cargo details. We recommend the right mode and route and send a clear, itemised quote.',
  },
  {
    step: '02',
    title: 'Pickup & Documentation',
    text: 'We collect the cargo, check every document and book space with the carrier.',
  },
  {
    step: '03',
    title: 'Customs & Transit',
    text: 'Clearance is filed, cargo moves by sea, air or road, and you receive regular status updates.',
  },
  {
    step: '04',
    title: 'Final Delivery',
    text: 'Your shipment is cleared at destination and delivered to the consignee’s door.',
  },
]

export const values = [
  { title: 'Transparent Pricing', text: 'Itemised quotes with no hidden surcharges at delivery.' },
  { title: 'Single Point of Contact', text: 'One team handles freight, customs and transport end to end.' },
  { title: 'Compliance First', text: 'Documentation checked before dispatch, not after a hold.' },
  { title: 'Always Reachable', text: 'Phone, WhatsApp and email updates at every milestone.' },
]

export const industries = [
  'Automotive & Auto Parts',
  'Pharmaceuticals',
  'Textiles & Apparel',
  'Engineering Goods',
  'FMCG & Retail',
  'E-commerce',
  'Agro & Perishables',
  'Electronics',
  'Handicrafts',
  'Chemicals',
]

export const faqs = [
  {
    q: 'What details do you need for a freight quote?',
    a: 'Origin and destination, type of cargo, approximate weight and volume (or number of packages with dimensions), preferred mode and your ready date. If you are unsure about any of these, send what you have and we will help you fill the gaps.',
  },
  {
    q: 'Do I need an IEC to import or export?',
    a: 'For most commercial imports and exports from India, yes. The Importer Exporter Code is issued by the DGFT. We can guide you through the application if you do not have one yet.',
  },
  {
    q: 'FCL or LCL: which one should I choose?',
    a: 'As a rough guide, if your cargo fills more than about 13–15 CBM, a full container is often cheaper and faster. Below that, LCL consolidation usually works out better. We compare both options in your quote.',
  },
  {
    q: 'Can you clear cargo that another forwarder shipped?',
    a: 'Yes. We offer customs clearance and delivery as a standalone service at ports, airports and ICDs, whoever moved the cargo internationally.',
  },
  {
    q: 'How will I know where my shipment is?',
    a: 'You receive milestone updates on WhatsApp or email: booking, departure, arrival, clearance and delivery. You can also send us your booking, B/L or AWB number at any time for a live status.',
  },
  {
    q: 'Do you handle dangerous or temperature-controlled goods?',
    a: 'Yes, subject to carrier acceptance and correct documentation such as the MSDS and DG declaration. Reefer containers and cold-chain air options are available.',
  },
]

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services', children: services.map((s) => ({ to: `/services/${s.slug}`, label: s.title })) },
  { to: '/track', label: 'Track' },
  { to: '/contact', label: 'Contact' },
]
