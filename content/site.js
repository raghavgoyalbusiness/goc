/**
 * GOC — Goyal Group of Companies
 * ═══════════════════════════════════════════════════════════════════
 * SINGLE SOURCE OF TRUTH for every page. Companies, people, news,
 * jobs, reports, milestones, offices and legal copy all live here.
 *
 * PLACEHOLDER POLICY
 *   ph('...')          inline placeholder. Renders with a dotted brass
 *                      underline so it is visible during review.
 *   placeholder: true  record-level. Renders normally, but is listed in
 *                      the generated PLACEHOLDERS.md report.
 *
 * No financial figure, employee count, client name or press quote in
 * this file is presented as verified fact. Run `npm run build` and read
 * PLACEHOLDERS.md for the complete fill-in list.
 * ═══════════════════════════════════════════════════════════════════
 */

const FOUNDED = 1969;
const YEARS = new Date().getFullYear() - FOUNDED;
const ph = (text) => ({ __ph: true, text });

const site = {
  name: 'Goyal Group of Companies',
  short: 'GOC',
  founded: FOUNDED,
  years: YEARS,
  positioning: 'Built in Delhi. Building for the next generation.',
  description:
    'Goyal Group of Companies is a Delhi-headquartered family business group, founded in 1969. Three generations across packaging and industrial materials, technology, property and early-stage investment.',

  /* ── Navigation ─────────────────────────────────────────────── */
  nav: [
    { label: 'Group', href: '/group/', children: [
      { label: 'About the Group', href: '/group/' },
      { label: 'Legacy and Heritage', href: '/legacy/' },
      { label: 'Leadership', href: '/leadership/' },
      { label: 'Board of Directors', href: '/board/' }
    ]},
    { label: 'Businesses', href: '/businesses/', mega: true },
    { label: 'Responsibility', href: '/responsibility/', children: [
      { label: 'Responsibility', href: '/responsibility/' },
      { label: 'Sustainability', href: '/sustainability/' },
      { label: 'Code of Conduct', href: '/code-of-conduct/' }
    ]},
    { label: 'Investors', href: '/investors/' },
    { label: 'Newsroom', href: '/newsroom/', children: [
      { label: 'Newsroom', href: '/newsroom/' },
      { label: 'Media Kit', href: '/media-kit/' }
    ]},
    { label: 'Careers', href: '/careers/', children: [
      { label: 'Open Roles', href: '/careers/' },
      { label: 'Life at GOC', href: '/life-at-goc/' }
    ]},
    { label: 'Contact', href: '/contact/' }
  ],

  office: {
    lines: [ph('Building name and street'), 'Sadar Bazar', 'Delhi 110006', 'India'],
    cin: ph('CIN to be confirmed'),
    phone: ph('+91 11 0000 0000'),
    email: ph('office@goc.example')
  },

  social: [
    { label: 'LinkedIn', href: ph('LinkedIn URL') },
    { label: 'Email', href: 'mailto:office@goc.example' }
  ],

  /* ── Home ───────────────────────────────────────────────────── */
  hero: {
    eyebrow: `Since ${FOUNDED}`,
    headline: 'Built in Delhi.\nBuilding for the next generation.',
    standfirst:
      'A family business group in its third generation. Packaging and industrial materials, technology, property and early-stage investment.',
    cta: { label: 'The group', href: '/group/' },
    image: {
      alt: 'Wide view of a Delhi wholesale market street at first light, shutters half raised, handcarts stacked with wrapped goods.',
      label: 'Sadar Bazar at opening hour'
    }
  },

  /* Years and Businesses are derived from facts on this page.
     People and Markets are unverified — supply before launch. */
  metrics: [
    { value: YEARS, suffix: '', label: 'Years of enterprise', note: `Since ${FOUNDED}` },
    { value: 4, suffix: '', label: 'Group businesses', note: 'Across four sectors' },
    { value: 250, suffix: '+', label: 'People at work', note: 'Group-wide', placeholder: true },
    { value: 12, suffix: '', label: 'Markets served', note: 'States and territories', placeholder: true }
  ],

  group: {
    eyebrow: 'The group',
    heading: 'One house, four kinds of work.',
    body: [
      `Goyal Group of Companies began in ${FOUNDED} with a single shopfront in Sadar Bazar. The trade then was packaging material, sold by weight, on terms agreed by hand.`,
      'The work now reaches further. Industrial materials still sit at the centre. Around them we have built a technology company, a property business and a vehicle for early-stage investment.',
      'The method has not changed. We take positions we intend to hold. We pay on time. We build for the generation that follows.'
    ],
    image: {
      alt: 'Portrait of three generations of the Goyal family standing in the doorway of the original Sadar Bazar premises.',
      label: 'Three generations, one doorway'
    }
  },

  businessesIntro: {
    eyebrow: 'Our businesses',
    heading: 'Four companies. One standard of conduct.',
    body: 'Each business is run on its own terms and held to the same account.'
  },

  /* ── Group companies ────────────────────────────────────────── */
  companies: [
    {
      slug: 'nk-sales-centre',
      name: 'NK Sales Centre',
      sector: 'Packaging & Industrial Materials',
      established: 1969,
      descriptor: 'HDPE products, packaging nets and wholesale distribution.',
      thumbAlt: 'Rolls of extruded HDPE netting stacked in a warehouse aisle.',
      external: { label: ph('nksalescentre.example'), href: ph('#') },
      hero: {
        alt: 'Rolls of extruded HDPE netting stacked to the ceiling of a warehouse, lit from a high window.',
        label: 'Materials, stacked and counted'
      },
      overview: [
        `The founding business of the group and its longest-running concern. NK Sales Centre has traded in packaging and industrial materials from Sadar Bazar since ${FOUNDED}.`,
        'The company supplies manufacturers, agricultural buyers and the wholesale trade. Its range is narrow by design and held in depth, so that orders are filled from stock rather than promised forward.'
      ],
      whatWeDo: [
        { title: 'HDPE products', body: 'High-density polyethylene woven and extruded goods, supplied in standard and made-to-order specification.' },
        { title: 'Packaging nets', body: 'Extruded netting for produce, industrial bundling and protective sleeving, in a range of gauges and apertures.' },
        { title: 'Wholesale distribution', body: 'Depth of stock and settled credit terms for the trade, served from Delhi across the northern market.' }
      ],
      numbers: [
        { value: String(new Date().getFullYear() - 1969), label: 'Years in trade', note: 'Continuous since 1969' },
        { value: ph('000'), label: 'Active trade accounts', placeholder: true },
        { value: ph('000 sq ft'), label: 'Warehousing under management', placeholder: true }
      ],
      contact: { role: 'Business enquiries, NK Sales Centre', email: ph('nk@goc.example') }
    },
    {
      slug: 'anton',
      name: 'Anton',
      sector: 'Technology',
      established: 2024,
      establishedPlaceholder: true,
      descriptor: 'AI infrastructure for brand and creator commerce.',
      thumbAlt: 'Two monitors showing dense data tables in a quiet workspace at dusk.',
      external: { label: ph('anton.example'), href: ph('#') },
      hero: {
        alt: 'A quiet workspace at dusk, two monitors showing dense data tables, a notebook open beside the keyboard.',
        label: 'Working late on the pipeline'
      },
      overview: [
        'Anton builds the infrastructure that brands and creators use to trade with one another.',
        'The company works on the unglamorous layer: attribution, measurement, and the systems that let a commercial arrangement be verified rather than assumed.'
      ],
      whatWeDo: [
        { title: 'Attribution infrastructure', body: 'Systems that record what a piece of creator work actually did, and hold that record where both sides can see it.' },
        { title: 'Commerce tooling', body: 'Software for the operating side of brand and creator partnerships, from brief to settlement.' },
        { title: 'Applied research', body: 'Model and retrieval work carried out against the group’s own operating problems before it is offered outward.' }
      ],
      numbers: [
        { value: ph('0000'), label: 'Creators on platform', placeholder: true },
        { value: ph('000'), label: 'Brands served', placeholder: true },
        { value: ph('0'), label: 'Markets live', placeholder: true }
      ],
      contact: { role: 'Partnership enquiries, Anton', email: ph('anton@goc.example') }
    },
    {
      slug: 'goc-realty',
      name: 'GOC Realty',
      sector: 'Property',
      established: 2011,
      establishedPlaceholder: true,
      descriptor: 'Commercial and industrial property, held for income.',
      thumbAlt: 'A plain industrial facade in morning light, loading bays shuttered.',
      external: { label: ph('Site to be confirmed'), href: ph('#') },
      hero: {
        alt: 'A plain industrial building facade in morning light, loading bays shuttered, a service road empty in front.',
        label: 'Held, not traded'
      },
      overview: [
        'GOC Realty holds and manages the group’s commercial and industrial property, including the warehousing the trading business runs from.',
        'The portfolio is held for income rather than turned for gain. Buildings are bought to be kept, maintained on a schedule, and let on terms both sides can live with for a long time.'
      ],
      whatWeDo: [
        { title: 'Industrial and warehousing', body: 'Storage and light-industrial space in and around Delhi, let to the trade and to the group’s own businesses.' },
        { title: 'Commercial leasing', body: 'Office and retail space managed directly, with maintenance carried out in-house rather than contracted out.' },
        { title: 'Asset management', body: 'Long-hold ownership: planned maintenance, steady tenants and a preference for renewal over churn.' }
      ],
      numbers: [
        { value: ph('00'), label: 'Properties under management', placeholder: true },
        { value: ph('000,000 sq ft'), label: 'Lettable area', placeholder: true },
        { value: ph('00%'), label: 'Occupancy', placeholder: true }
      ],
      contact: { role: 'Leasing enquiries, GOC Realty', email: ph('realty@goc.example') }
    },
    {
      slug: 'goc-ventures',
      name: 'GOC Ventures',
      sector: 'Investments',
      established: 2025,
      establishedPlaceholder: true,
      descriptor: 'Early-stage investment and new business incubation.',
      thumbAlt: 'A long plain table with chairs pulled back after a meeting.',
      external: { label: ph('Site to be confirmed'), href: ph('#') },
      hero: {
        alt: 'A long table in a plain room, chairs pulled back, papers squared at one end after a meeting.',
        label: 'Where positions are taken'
      },
      overview: [
        'GOC Ventures holds the group’s early-stage positions and incubates businesses started from inside the house.',
        'We invest our own balance sheet. There is no fund, no outside capital and no timetable for exit, which lets us hold a position for as long as the business needs.'
      ],
      whatWeDo: [
        { title: 'Early-stage investment', body: 'Minority positions in founder-led companies, taken at the first institutional round and held long.' },
        { title: 'Incubation', body: 'New businesses built inside the group, given operating support and a balance sheet until they can stand alone.' },
        { title: 'Operating support', body: 'Access to the group’s distribution, credit relationships and half-century of trade experience in Delhi.' }
      ],
      numbers: [
        { value: ph('00'), label: 'Positions held', placeholder: true },
        { value: ph('0'), label: 'Businesses incubated', placeholder: true },
        { value: 'Evergreen', label: 'Holding period', note: 'Own balance sheet, no fund life' }
      ],
      contact: { role: 'Investment enquiries, GOC Ventures', email: ph('ventures@goc.example') }
    }
  ],

  /* ── Legacy ─────────────────────────────────────────────────── */
  eras: [
    { id: 'all', label: 'All years' },
    { id: 'e1', label: '1969–1990', from: 1969, to: 1990 },
    { id: 'e2', label: '1991–2010', from: 1991, to: 2010 },
    { id: 'e3', label: '2011–present', from: 2011, to: 9999 }
  ],

  /* Narrative placeholder. Dates and events to be confirmed by the family
     before launch, with the exception of 1969, which is a brand fact. */
  timeline: [
    {
      year: 1969, title: 'A shopfront in Sadar Bazar',
      body: 'NK Sales Centre opens as a trading house in packaging materials, on one floor of a Sadar Bazar building.',
      detail: 'The founding premises were a single room with stock held on the floor above. Trade was conducted in person, on terms agreed by hand, with a cloth-bound ledger kept daily. The shopfront remains in the family.'
    },
    {
      year: 1978, title: 'The first warehouse', placeholder: true,
      body: 'Stock moves out of the shop and into dedicated storage. Distribution widens beyond the city.',
      detail: 'Dedicated storage let the business hold depth rather than order forward, which became the difference the trade valued: an order filled the same day, from stock, at the agreed price.'
    },
    {
      year: 1984, title: 'Extrusion brought in-house', placeholder: true,
      body: 'The company begins converting rather than only trading, taking control of specification.',
      detail: 'Converting in-house meant the specification sold was the specification made. Material could be checked before it left rather than after it was returned.'
    },
    {
      year: 1991, title: 'The second generation joins', placeholder: true,
      body: 'HDPE moves from a line on the invoice to the centre of the business.',
      detail: 'The second generation took the business into high-density polyethylene as its principal line, and widened distribution across the northern trade circuit.'
    },
    {
      year: 2004, title: 'Packaging nets added', placeholder: true,
      body: 'The range extends into extruded netting for produce and industrial bundling.',
      detail: 'Netting brought agricultural buyers into the book alongside the industrial trade, and evened out a business that had been seasonal.'
    },
    {
      year: 2011, title: 'Property held separately', placeholder: true,
      body: 'The group’s buildings are brought under a dedicated property company.',
      detail: 'Warehousing and commercial holdings were separated from the trading business so that each could be judged on its own accounts.'
    },
    {
      year: 2019, title: 'Fifty years', placeholder: true,
      body: 'The businesses are brought under one name. Goyal Group of Companies is formalised.',
      detail: 'Fifty years after the first shopfront, the family businesses were formalised under a single group name, with common standards for conduct, credit and reporting.'
    },
    {
      year: 2024, title: 'Anton is founded', placeholder: true,
      body: 'The group enters technology, building AI infrastructure for brand and creator commerce.',
      detail: 'The third generation started Anton inside the group, working on attribution and measurement for brand and creator commerce.'
    },
    {
      year: 2025, title: 'GOC Ventures established', placeholder: true,
      body: 'Early-stage positions and incubation are given their own vehicle and balance sheet.',
      detail: 'Ventures holds the group’s minority positions and incubates new businesses, funded from the group’s own balance sheet with no fund life and no timetable for exit.'
    }
  ],

  founderStory: {
    eyebrow: 'Founder',
    heading: 'The first ledger.',
    body: [
      `The group starts with one man, one room and one line of goods. In ${FOUNDED} he took a shopfront in Sadar Bazar and began trading packaging material to the wholesale market that surrounded him.`,
      'The terms were spoken. The ledger was kept by hand. What was agreed in the morning was honoured by evening, and the reputation that came from that is the asset the family has been living on ever since.',
      'Three generations later the goods have changed and the ledger is digital. The standard set in that first room has not moved.'
    ],
    image: {
      alt: 'A hand-ruled cloth-bound ledger open on a wooden counter, entries in ink, a brass weight holding the page.',
      label: 'The ledger, kept by hand'
    }
  },

  values: [
    { name: 'Trust', body: 'Terms are met without being chased. In a market that runs on credit, this is the whole of the business.' },
    { name: 'Longevity', body: 'We measure a decision by how it reads in twenty years, not by what it does to this quarter.' },
    { name: 'Craft', body: 'The specification is the specification. Material is checked before it is sold, not after it is returned.' },
    { name: 'Enterprise', body: 'Each generation is expected to build something of its own and to leave the house stronger than it found it.' }
  ],

  /* ── People ─────────────────────────────────────────────────── */
  /* Offices are listed by role. Names are withheld pending confirmation
     from the family — none have been invented. Fill the `name` field. */
  leadership: [
    { title: 'Chairman', name: ph('Name to be confirmed'), company: 'Goyal Group of Companies', generation: 'Second generation',
      bio: 'Holds the office of Chairman and carries responsibility for the conduct and continuity of the group. Joined the family business in the second generation and led the expansion of the packaging trade beyond Delhi.',
      image: { alt: 'Formal portrait of the Chairman of Goyal Group of Companies, seated, in half light.' }, placeholder: true },
    { title: 'Managing Director', name: ph('Name to be confirmed'), company: 'NK Sales Centre', generation: 'Second generation',
      bio: 'Runs the founding business day to day, with responsibility for buying, stock and the trade relationships that carry it.',
      image: { alt: 'Formal portrait of the Managing Director of NK Sales Centre, standing in a warehouse aisle.' }, placeholder: true },
    { title: 'Director, Technology', name: ph('Name to be confirmed'), company: 'Anton', generation: 'Third generation',
      bio: 'Leads the group’s technology company and its work on infrastructure for brand and creator commerce.',
      image: { alt: 'Formal portrait of the Director of Technology, seated at a plain desk.' }, placeholder: true },
    { title: 'Director, Property', name: ph('Name to be confirmed'), company: 'GOC Realty', generation: 'Second generation',
      bio: 'Responsible for the group’s property holdings, leasing and the maintenance programme carried out in-house.',
      image: { alt: 'Formal portrait of the Director of Property, standing on a loading floor.' }, placeholder: true },
    { title: 'Director, Investments', name: ph('Name to be confirmed'), company: 'GOC Ventures', generation: 'Third generation',
      bio: 'Responsible for the group’s early-stage positions, incubation programme and the operating support given to founders.',
      image: { alt: 'Formal portrait of the Director of Investments, standing beside a window.' }, placeholder: true },
    { title: 'Head of Operations', name: ph('Name to be confirmed'), company: 'Group', generation: '',
      bio: 'Carries warehousing, logistics and the fulfilment standard across the group’s trading operations.',
      image: { alt: 'Formal portrait of the Head of Operations, on a loading floor.' }, placeholder: true },
    { title: 'Head of Finance', name: ph('Name to be confirmed'), company: 'Group', generation: '',
      bio: 'Responsible for the group’s accounts, credit policy and its relationships with lenders and auditors.',
      image: { alt: 'Formal portrait of the Head of Finance, seated with papers squared on the desk.' }, placeholder: true },
    { title: 'Head of People', name: ph('Name to be confirmed'), company: 'Group', generation: '',
      bio: 'Responsible for hiring, training and the apprenticeship programme run at the group’s premises.',
      image: { alt: 'Formal portrait of the Head of People, seated in a plain meeting room.' }, placeholder: true }
  ],

  board: [
    { title: 'Chairman and Executive Director', name: ph('Name to be confirmed'), company: 'Goyal Group of Companies', since: ph('Year'),
      committees: ['Nomination'], type: 'Executive',
      bio: 'Chairs the board and carries responsibility for the conduct and continuity of the group.',
      image: { alt: 'Formal board portrait of the Chairman, seated against a plain background.' }, placeholder: true },
    { title: 'Executive Director', name: ph('Name to be confirmed'), company: 'NK Sales Centre', since: ph('Year'),
      committees: ['Risk'], type: 'Executive',
      bio: 'Executive director with responsibility for the trading business and its credit relationships.',
      image: { alt: 'Formal board portrait of an executive director, seated against a plain background.' }, placeholder: true },
    { title: 'Executive Director', name: ph('Name to be confirmed'), company: 'Group', since: ph('Year'),
      committees: ['Audit', 'Risk'], type: 'Executive',
      bio: 'Executive director with responsibility for group finance, reporting and audit.',
      image: { alt: 'Formal board portrait of an executive director, seated against a plain background.' }, placeholder: true },
    { title: 'Independent Director', name: ph('Name to be confirmed'), company: 'Independent', since: ph('Year'),
      committees: ['Audit'], type: 'Independent',
      bio: 'Independent director. Chairs the audit committee and reviews the group’s reporting and controls.',
      image: { alt: 'Formal board portrait of an independent director, seated against a plain background.' }, placeholder: true },
    { title: 'Independent Director', name: ph('Name to be confirmed'), company: 'Independent', since: ph('Year'),
      committees: ['Nomination', 'Risk'], type: 'Independent',
      bio: 'Independent director. Sits on the nomination and risk committees.',
      image: { alt: 'Formal board portrait of an independent director, seated against a plain background.' }, placeholder: true },
    { title: 'Company Secretary', name: ph('Name to be confirmed'), company: 'Group', since: ph('Year'),
      committees: [], type: 'Officer',
      bio: 'Company secretary. Responsible for statutory filings, board process and the group’s registers.',
      image: { alt: 'Formal board portrait of the company secretary, seated against a plain background.' }, placeholder: true }
  ],

  committees: [
    { name: 'Audit Committee', body: 'Reviews the group’s accounts, internal controls and the appointment of auditors. Chaired by an independent director.' },
    { name: 'Risk Committee', body: 'Reviews credit exposure, counterparty concentration, insurance and operational risk across the group.' },
    { name: 'Nomination Committee', body: 'Recommends board appointments and reviews succession across the group’s companies.' }
  ],

  chairman: {
    eyebrow: 'Chairman’s message',
    quote: 'A business is a promise held across time. Ours has been kept for more than five decades, in the same city, by the same family. Everything we have built since rests on that one thing.',
    name: ph('Name to be confirmed'),
    title: 'Chairman, Goyal Group of Companies'
  },

  /* ── Responsibility & Sustainability ────────────────────────── */
  responsibility: {
    eyebrow: 'Responsibility',
    heading: 'The city that built us.',
    statement: [
      'The group has drawn its living from one part of Delhi for more than five decades. What we return goes to the same few streets, and to the trades that work them.',
      'We do not run a campaign. We fund a small number of commitments, we fund them for a long time, and we report what they cost and what they did.'
    ],
    pillars: [
      { name: 'Education', body: 'School fees, materials and examination costs for the children of people who work in and around the group’s premises.',
        detail: 'Support is committed for the length of a child’s schooling rather than granted year by year, so that a family can plan against it.' },
      { name: 'Livelihood and skills', body: 'Training in warehousing, machine operation and accounts for young people entering the wholesale trade.',
        detail: 'Places are held open at group premises for supervised training, with a wage paid through the training period.' },
      { name: 'Material stewardship', body: 'Reducing what the packaging business sends to waste, and taking back what can be reprocessed.',
        detail: 'Recovery of offcut and returned stock, and a preference for specifications that can be reprocessed at end of use.' }
    ],
    metrics: [
      { value: ph('000'), label: 'Children supported through schooling', placeholder: true },
      { value: ph('00'), label: 'Trainees placed each year', placeholder: true },
      { value: ph('00%'), label: 'Offcut recovered for reprocessing', placeholder: true }
    ],
    programmes: [
      { name: ph('Programme name'), partner: ph('Partner organisation'), since: ph('Year'),
        body: 'A description of the programme, its partner and what it has committed to.', placeholder: true },
      { name: ph('Programme name'), partner: ph('Partner organisation'), since: ph('Year'),
        body: 'A description of the programme, its partner and what it has committed to.', placeholder: true },
      { name: ph('Programme name'), partner: ph('Partner organisation'), since: ph('Year'),
        body: 'A description of the programme, its partner and what it has committed to.', placeholder: true }
    ]
  },

  sustainability: {
    eyebrow: 'Sustainability',
    heading: 'Material, handled properly.',
    lede: 'We work in plastics. The honest position is not to claim the trade is clean, but to reduce what it wastes and to be accurate about the rest.',
    statement: [
      'A packaging business consumes material and produces offcut. Ours does both. The work is to consume less of the first and recover more of the second, and to say plainly where we have not managed it.',
      'We report against three areas. Where a figure is not yet measured, it is shown as unmeasured rather than estimated.'
    ],
    areas: [
      { name: 'Material recovery', body: 'Offcut and returned stock collected for reprocessing rather than disposal.',
        detail: 'Recovery is measured at the converting line and at the warehouse, and reported as a share of material handled.' },
      { name: 'Energy at the premises', body: 'Consumption at warehousing and converting, and the steps taken to reduce it.',
        detail: 'Lighting, extrusion and cold-storage load are the three largest lines. Each is metered separately.' },
      { name: 'Specification and end of use', body: 'A preference for specifications that can be reprocessed once the buyer has finished with them.',
        detail: 'Where a customer’s requirement allows, we quote the reprocessable specification first and state the difference in cost.' }
    ],
    metrics: [
      { value: ph('00%'), label: 'Material recovered for reprocessing', placeholder: true },
      { value: ph('000 kWh'), label: 'Energy per tonne handled', placeholder: true },
      { value: ph('00%'), label: 'Range available in reprocessable specification', placeholder: true }
    ],
    commitments: [
      { year: ph('Year'), body: 'A stated commitment, its target and the year it is measured against.', placeholder: true },
      { year: ph('Year'), body: 'A stated commitment, its target and the year it is measured against.', placeholder: true }
    ]
  },

  /* ── Careers ────────────────────────────────────────────────── */
  careers: {
    eyebrow: 'Careers',
    heading: 'Long work, done properly.',
    intro: 'We hire slowly and we keep people. Most of the group has been here longer than a decade, and several have been here longer than that.',
    culture: [
      { title: 'You will be given the whole job', body: 'Responsibility here is handed over in one piece. You will own an account, a line, or a system, and you will answer for it.' },
      { title: 'The standard is external', body: 'Work is judged by what the customer received, not by what was intended. That is the only measure we keep.' },
      { title: 'We are patient with people', body: 'Skills are taught. We would rather train someone for two years than replace them twice in the same period.' }
    ],
    generalCta: {
      heading: 'No role that fits.',
      body: 'Write to us anyway. We keep applications on file and we do come back to them.',
      label: 'Send a general application',
      href: '/contact/?enquiry=careers'
    }
  },

  /* Job records drive /careers/ filters and each /careers/<slug>/ page.
     Titles and descriptions are placeholders — replace before launch. */
  jobs: [
    { slug: 'warehouse-supervisor', title: 'Warehouse Supervisor', company: 'NK Sales Centre',
      department: 'Operations', location: 'Sadar Bazar, Delhi', type: 'Full time', posted: '2026-07-14', placeholder: true,
      summary: 'Run the day shift at the group’s principal warehouse: goods in, stock accuracy, and dispatch against the order book.',
      responsibilities: ['Supervise goods in, put-away and dispatch for the day shift.','Hold stock accuracy against the book and investigate variances.','Set the loading schedule against the day’s orders.','Keep the floor to the safety standard and train new staff on it.'],
      requirements: ['Experience supervising a warehouse or distribution floor.','Comfortable with stock systems and with a paper trail.','Working Hindi and English.','A record of keeping people rather than replacing them.'] },
    { slug: 'trade-accounts-executive', title: 'Trade Accounts Executive', company: 'NK Sales Centre',
      department: 'Sales', location: 'Sadar Bazar, Delhi', type: 'Full time', posted: '2026-07-02', placeholder: true,
      summary: 'Hold a book of trade accounts: quoting, order taking, and the credit relationship that sits underneath it.',
      responsibilities: ['Carry a book of wholesale and manufacturing accounts.','Quote against specification and hold the price agreed.','Watch credit exposure and chase terms before they slip.','Bring specification questions back to the converting line.'],
      requirements: ['Experience in wholesale, distribution or industrial sales.','An understanding of credit terms in the trade.','Working Hindi and English.','Willing to be answerable for a book.'] },
    { slug: 'backend-engineer', title: 'Backend Engineer', company: 'Anton',
      department: 'Engineering', location: 'Delhi', type: 'Full time', posted: '2026-08-05', placeholder: true,
      summary: 'Build and run the attribution pipeline: ingestion, matching and the record that both sides of a partnership can rely on.',
      responsibilities: ['Own services in the attribution and measurement pipeline.','Design for correctness first: the record has to survive a dispute.','Carry your own services in production.','Write the tests that let someone else change your code.'],
      requirements: ['Solid backend experience in a typed language.','Comfortable with relational data modelling and with queues.','Able to reason about correctness under partial failure.','No specific framework required.'] },
    { slug: 'applied-ml-engineer', title: 'Applied ML Engineer', company: 'Anton',
      department: 'Engineering', location: 'Delhi', type: 'Full time', posted: '2026-08-11', placeholder: true,
      summary: 'Work on retrieval and matching against the group’s own operating problems before it is offered outward.',
      responsibilities: ['Build retrieval and matching systems for commerce data.','Measure against a held-out set, not against intuition.','Take a model from notebook to a service someone else can call.','State the error bars and hold to them.'],
      requirements: ['Practical experience shipping ML into production.','Strong grounding in evaluation and in what a metric hides.','Comfortable with Python and with the data layer beneath it.'] },
    { slug: 'property-manager', title: 'Property Manager', company: 'GOC Realty',
      department: 'Property', location: 'Delhi', type: 'Full time', posted: '2026-06-20', placeholder: true,
      summary: 'Manage a portfolio of commercial and industrial units: tenants, maintenance schedule and renewals.',
      responsibilities: ['Hold the tenant relationship across a portfolio of units.','Run the planned maintenance schedule and the in-house team against it.','Negotiate renewals with a bias toward keeping good tenants.','Report occupancy and arrears monthly.'],
      requirements: ['Experience managing commercial or industrial property.','Comfortable negotiating a lease and holding to it.','Willing to be on site rather than behind a desk.'] },
    { slug: 'accounts-assistant', title: 'Accounts Assistant', company: 'Group',
      department: 'Finance', location: 'Sadar Bazar, Delhi', type: 'Full time', posted: '2026-07-28', placeholder: true,
      summary: 'Support the group finance function: ledgers, reconciliation and the monthly close.',
      responsibilities: ['Maintain purchase and sales ledgers across group companies.','Reconcile bank and supplier accounts monthly.','Prepare the schedules the close is built from.','Flag credit exposure as it moves.'],
      requirements: ['A recognised accounting qualification, or study toward one.','Accurate with a ledger and unhurried about it.','Comfortable with spreadsheets and with an accounting package.'] },
    { slug: 'operations-apprentice', title: 'Operations Apprentice', company: 'NK Sales Centre',
      department: 'Operations', location: 'Sadar Bazar, Delhi', type: 'Internship', posted: '2026-08-01', placeholder: true,
      summary: 'A paid twelve-month training place on the warehouse and converting floor, with a wage from the first day.',
      responsibilities: ['Rotate through goods in, converting, stock and dispatch.','Learn the specification and how material is checked.','Work to the safety standard and help hold others to it.'],
      requirements: ['No prior experience required.','School completed, and willing to learn on a floor.','Working Hindi.'] },
    { slug: 'design-lead', title: 'Design Lead', company: 'Anton',
      department: 'Design', location: 'Delhi', type: 'Contract', posted: '2026-07-19', placeholder: true,
      summary: 'Own the interface for the commerce tooling: brief to settlement, for both sides of a partnership.',
      responsibilities: ['Own the product surface end to end.','Design for the operator, not for the screenshot.','Build and hold a component library the engineers can use.'],
      requirements: ['A portfolio of shipped product work, not concepts.','Comfortable in a codebase.','Able to write the copy as well as draw the box.'] },
    { slug: 'credit-controller', title: 'Credit Controller', company: 'Group',
      department: 'Finance', location: 'Delhi', type: 'Full time', posted: '2026-06-30', placeholder: true,
      summary: 'Hold the group’s credit policy across its trading accounts, and the relationships that make it work.',
      responsibilities: ['Set and review limits against the trade book.','Chase terms early and in person where it helps.','Report exposure and concentration to the risk committee.'],
      requirements: ['Experience in credit control in a trading or distribution business.','Firm without being adversarial.','Working Hindi and English.'] }
  ],

  lifeAtGoc: {
    eyebrow: 'Life at GOC',
    heading: 'What the days are actually like.',
    lede: 'The group is small enough that you will know everyone, and old enough that most of them have been here a long time.',
    body: [
      'Work starts early. The market around the Sadar Bazar premises opens before the office does, and the trading business runs to its hours rather than to ours.',
      'Decisions are made by the person doing the work, in front of the person who will live with the result. There is very little between a question and an answer.'
    ],
    pillars: [
      { name: 'Trained, not filtered', body: 'We hire for temperament and teach the skill. The apprenticeship on the warehouse floor is paid from the first day.' },
      { name: 'Kept, not churned', body: 'The average tenure across the group is long. Where someone is struggling the first response is training, not replacement.' },
      { name: 'One floor, one standard', body: 'The people who buy the material and the people who move it work in the same building and eat at the same table.' }
    ],
    images: [
      { alt: 'The group office in the early morning, ledgers open, tea glasses on a wooden desk.', label: 'Before the market opens' },
      { alt: 'Two colleagues checking a roll of netting against a specification sheet on the converting floor.', label: 'Checking against the sheet' },
      { alt: 'The warehouse team at the end of a shift, loading bay doors open onto the street.', label: 'End of the day shift' }
    ]
  },

  /* ── Newsroom ───────────────────────────────────────────────── */
  /* Every article below is placeholder copy written to exercise the
     filters, search and pagination. Replace with real notices. */
  newsCategories: ['Group', 'NK Sales Centre', 'Anton', 'GOC Realty', 'GOC Ventures', 'Responsibility'],

  news: [
    { slug: 'group-statement-on-the-year', date: '2026-08-12', category: 'Group', placeholder: true,
      title: 'A statement on the year to March',
      excerpt: 'The Chairman sets out the group’s position at the close of the financial year and the priorities for the one ahead.',
      body: ['The group closed the year with its four businesses trading and its balance sheet unchanged in character: owned, unlevered where it can be, and held for the long term.','Priorities for the year ahead are stated plainly. Hold the trade book. Finish the warehouse programme. Keep the technology company funded to its own plan rather than to a market’s.'] },
    { slug: 'nk-warehouse-programme', date: '2026-07-30', category: 'NK Sales Centre', placeholder: true,
      title: 'Warehouse programme reaches its second phase',
      excerpt: 'Work on racking and goods-in at the principal warehouse moves into its second phase, with no interruption to the order book.',
      body: ['The second phase covers racking, goods-in and the dispatch bays. Work is scheduled around the trading day so that the order book is not interrupted.','The programme is funded from the group’s own balance sheet and is expected to complete within the year.'] },
    { slug: 'anton-attribution-release', date: '2026-07-18', category: 'Anton', placeholder: true,
      title: 'Anton releases its attribution record to first partners',
      excerpt: 'The company opens its attribution and measurement record to a first group of brand and creator partners.',
      body: ['The record is designed so that both sides of a partnership can see the same thing at the same time, and so that a disputed number can be traced rather than argued.','A first group of partners is now working against it. The company is not disclosing partner names at this stage.'] },
    { slug: 'realty-industrial-acquisition', date: '2026-07-04', category: 'GOC Realty', placeholder: true,
      title: 'GOC Realty adds an industrial holding',
      excerpt: 'The property company acquires an industrial unit for long-term income, taking the portfolio into a new corridor.',
      body: ['The unit is held for income rather than for resale, on the same basis as the rest of the portfolio.','Terms have not been disclosed. The building is let and will remain so.'] },
    { slug: 'ventures-first-positions', date: '2026-06-22', category: 'GOC Ventures', placeholder: true,
      title: 'GOC Ventures takes its first positions',
      excerpt: 'The investment company confirms its first minority positions in founder-led businesses.',
      body: ['Positions are minority, taken from the group’s own balance sheet, and held without a timetable for exit.','The company is not disclosing the businesses at this stage.'] },
    { slug: 'schooling-commitment-renewed', date: '2026-06-09', category: 'Responsibility', placeholder: true,
      title: 'Schooling commitment renewed for a further term',
      excerpt: 'The group renews its schooling support for the children of people working in and around its premises.',
      body: ['Support covers fees, materials and examination costs, and is committed for the length of a child’s schooling rather than year by year.','The commitment is funded directly by the group and reported annually.'] },
    { slug: 'audit-committee-appointment', date: '2026-05-27', category: 'Group', placeholder: true,
      title: 'Board confirms an audit committee appointment',
      excerpt: 'The board confirms an independent appointment to chair the audit committee.',
      body: ['The appointment follows a review by the nomination committee.','The committee reviews the group’s accounts, internal controls and the appointment of auditors.'] },
    { slug: 'nk-reprocessable-range', date: '2026-05-14', category: 'NK Sales Centre', placeholder: true,
      title: 'Reprocessable specification quoted first across the range',
      excerpt: 'Where a customer’s requirement allows, the reprocessable specification is now quoted first, with the cost difference stated.',
      body: ['The change is procedural rather than promotional. Where a requirement can be met by a specification that can be reprocessed at end of use, that specification is quoted first.','Where it costs more, the difference is stated on the quotation.'] },
    { slug: 'anton-research-note', date: '2026-04-30', category: 'Anton', placeholder: true,
      title: 'A note on measuring creator work',
      excerpt: 'The company publishes a short note on what current measurement practice hides, and what it proposes instead.',
      body: ['The note sets out where common attribution practice breaks down, and what a defensible record would need to contain.','It is published without a product claim attached.'] },
    { slug: 'apprenticeship-intake', date: '2026-04-16', category: 'Responsibility', placeholder: true,
      title: 'Apprenticeship intake opens on the warehouse floor',
      excerpt: 'Paid twelve-month training places open on the warehouse and converting floor, with a wage from the first day.',
      body: ['Places are held open at the group’s premises for supervised training in warehousing, machine operation and accounts.','A wage is paid through the training period. No prior experience is required.'] },
    { slug: 'group-fifty-seventh-year', date: '2026-03-31', category: 'Group', placeholder: true,
      title: 'The group enters its fifty-seventh year',
      excerpt: 'A short note marking the anniversary of the first shopfront in Sadar Bazar.',
      body: ['The business opened in 1969 on one floor of a Sadar Bazar building. The premises remain in the family.','No event is planned. The note is recorded here for the register.'] },
    { slug: 'realty-maintenance-in-house', date: '2026-03-12', category: 'GOC Realty', placeholder: true,
      title: 'Maintenance brought fully in-house',
      excerpt: 'The property company completes the move to an in-house maintenance team across the portfolio.',
      body: ['Planned maintenance across the portfolio is now carried out by the company’s own team rather than contracted out.','The change is expected to hold standards steadier and to shorten response times for tenants.'] },
    { slug: 'credit-policy-review', date: '2026-02-24', category: 'Group', placeholder: true,
      title: 'Risk committee completes its credit policy review',
      excerpt: 'The committee completes its annual review of credit limits, counterparty concentration and insurance across the group.',
      body: ['The review covers limits against the trade book, concentration by counterparty, and the group’s insurance position.','No change to the group’s credit posture was recommended.'] },
    { slug: 'anton-hiring-engineering', date: '2026-02-05', category: 'Anton', placeholder: true,
      title: 'Anton opens engineering roles in Delhi',
      excerpt: 'The technology company opens backend and applied machine learning roles, based in Delhi.',
      body: ['Roles are listed on the group’s careers pages and applications are read by the company hiring.','The company is not using recruitment agencies for these roles.'] }
  ],

  /* ── Investors ──────────────────────────────────────────────── */
  /* No financial figures are stated. Each row is a document record whose
     file has not been supplied — every download link is a placeholder. */
  investors: {
    eyebrow: 'Investors',
    heading: 'Reports, results and disclosures.',
    lede: 'The group is privately held. Documents published here are provided for lenders, counterparties and regulators, and are listed as filed.',
    notice: 'Goyal Group of Companies is a privately held family group. Nothing on this page is an offer of securities or an invitation to invest.',
    tabs: [
      { id: 'annual', label: 'Annual Reports' },
      { id: 'quarterly', label: 'Quarterly Results' },
      { id: 'announcements', label: 'Announcements' },
      { id: 'policies', label: 'Policies' }
    ],
    documents: [
      { tab: 'annual', title: ph('Annual Report FY 2025–26'), date: '2026-06-30', year: '2026', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'annual', title: ph('Annual Report FY 2024–25'), date: '2025-06-28', year: '2025', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'annual', title: ph('Annual Report FY 2023–24'), date: '2024-06-29', year: '2024', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'quarterly', title: ph('Results for the quarter ended June 2026'), date: '2026-07-31', year: '2026', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'quarterly', title: ph('Results for the quarter ended March 2026'), date: '2026-04-30', year: '2026', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'quarterly', title: ph('Results for the quarter ended December 2025'), date: '2026-01-31', year: '2026', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'quarterly', title: ph('Results for the quarter ended September 2025'), date: '2025-10-31', year: '2025', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'announcements', title: ph('Notice of the annual general meeting'), date: '2026-08-01', year: '2026', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'announcements', title: ph('Appointment of an independent director'), date: '2026-05-27', year: '2026', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'announcements', title: ph('Change of registered office details'), date: '2025-11-14', year: '2025', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'policies', title: ph('Code of Conduct'), date: '2026-01-05', year: '2026', kind: 'PDF', size: ph('0.0 MB'), href: '/code-of-conduct/', placeholder: true },
      { tab: 'policies', title: ph('Related Party Transactions Policy'), date: '2025-09-02', year: '2025', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'policies', title: ph('Whistleblower Policy'), date: '2025-09-02', year: '2025', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
      { tab: 'policies', title: ph('Risk Management Policy'), date: '2024-12-18', year: '2024', kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true }
    ]
  },

  mediaKit: {
    eyebrow: 'Media kit',
    heading: 'Assets and facts for publication.',
    lede: 'Logos, portraits and the group fact sheet. For anything not listed here, write to the press desk.',
    groups: [
      { name: 'Identity', items: [
        { title: ph('GOC wordmark, navy (SVG, EPS, PNG)'), kind: 'ZIP', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
        { title: ph('GOC wordmark, reversed (SVG, EPS, PNG)'), kind: 'ZIP', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
        { title: ph('Brand guidelines'), kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true }
      ]},
      { name: 'Photography', items: [
        { title: ph('Leadership portraits'), kind: 'ZIP', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
        { title: ph('Premises and operations'), kind: 'ZIP', size: ph('0.0 MB'), href: ph('#'), placeholder: true }
      ]},
      { name: 'Written', items: [
        { title: ph('Group fact sheet'), kind: 'PDF', size: ph('0.0 MB'), href: ph('#'), placeholder: true },
        { title: ph('Company boilerplate'), kind: 'DOCX', size: ph('0.0 MB'), href: ph('#'), placeholder: true }
      ]}
    ],
    usage: [
      'The wordmark is not to be redrawn, recoloured or set in another typeface.',
      'Portraits are supplied for editorial use in connection with the group and its companies.',
      'Where a figure is required, use the group fact sheet rather than a figure taken from this site.'
    ]
  },

  /* ── Suppliers and partners ─────────────────────────────────── */
  suppliers: {
    eyebrow: 'Suppliers and partners',
    heading: 'How we buy, and what we expect.',
    lede: 'We hold few suppliers and we hold them for a long time. The terms below are the ones we ask to be judged by as well.',
    principles: [
      { name: 'We pay on time', body: 'Invoices are settled to the agreed term without being chased. If we cannot meet a term we say so before it falls due, not after.' },
      { name: 'We hold the specification', body: 'What is ordered is what is expected. Where a substitution is needed we ask first rather than accept it quietly.' },
      { name: 'We stay', body: 'A supplier relationship here is expected to last years. We do not run reverse auctions and we do not re-tender to move a price a fraction.' }
    ],
    expectations: [
      'Compliance with applicable labour, safety and environmental law in the supplier’s jurisdiction.',
      'No child or forced labour at any tier the supplier controls or subcontracts.',
      'Accurate documentation of material specification and origin.',
      'Prompt written notice of anything that would affect delivery, safety or specification.'
    ],
    process: [
      { step: 'Introduction', body: 'Write to the group office with what you supply and to whom. There is no portal and no registration fee.' },
      { step: 'Assessment', body: 'We look at specification, capacity and record. For material suppliers this includes a sample against our own check.' },
      { step: 'Trial', body: 'A first order at working volume, on standard terms, so both sides can see how the other operates.' },
      { step: 'Terms', body: 'Where the trial holds, terms are agreed in writing and reviewed annually rather than continuously.' }
    ]
  },

  /* ── Contact ────────────────────────────────────────────────── */
  contact: {
    eyebrow: 'Contact',
    heading: 'Write to the group.',
    intro: 'Enquiries reach the group office in Sadar Bazar and are directed from there. We answer within two working days.',
    enquiryTypes: [
      { value: 'general', label: 'General', dept: 'Group office', email: ph('office@goc.example') },
      { value: 'business', label: 'Business', dept: 'Business development', email: ph('business@goc.example') },
      { value: 'media', label: 'Media', dept: 'Press desk', email: ph('press@goc.example') },
      { value: 'careers', label: 'Careers', dept: 'People', email: ph('careers@goc.example') },
      { value: 'supplier', label: 'Supplier', dept: 'Procurement', email: ph('suppliers@goc.example') }
    ],
    offices: [
      { id: 'delhi', name: 'Registered office', city: 'Delhi',
        lines: [ph('Building name and street'), 'Sadar Bazar', 'Delhi 110006', 'India'],
        phone: ph('+91 11 0000 0000'), email: ph('office@goc.example'),
        hours: 'Monday to Saturday, 09:30 to 18:30 IST',
        mapAlt: 'Street map showing the Goyal Group registered office in Sadar Bazar, Delhi 110006.' },
      { id: 'warehouse', name: 'Warehouse and dispatch', city: 'Delhi',
        lines: [ph('Unit and street'), ph('Industrial area'), ph('Delhi 1100XX'), 'India'],
        phone: ph('+91 11 0000 0000'), email: ph('dispatch@goc.example'),
        hours: 'Monday to Saturday, 08:00 to 20:00 IST',
        mapAlt: 'Street map showing the Goyal Group warehouse and dispatch facility in Delhi.', placeholder: true },
      { id: 'anton', name: 'Anton', city: 'Delhi',
        lines: [ph('Building name and street'), ph('Locality'), ph('Delhi 1100XX'), 'India'],
        phone: '', email: ph('anton@goc.example'),
        hours: 'Monday to Friday, 10:00 to 19:00 IST',
        mapAlt: 'Street map showing the Anton office in Delhi.', placeholder: true }
    ],
    departments: [
      { name: 'Group office', role: 'General enquiries', email: ph('office@goc.example'), phone: ph('+91 11 0000 0000') },
      { name: 'NK Sales Centre', role: 'Trade and supply', email: ph('nk@goc.example'), phone: ph('+91 11 0000 0000') },
      { name: 'Anton', role: 'Technology and partnerships', email: ph('anton@goc.example'), phone: '' },
      { name: 'GOC Realty', role: 'Leasing', email: ph('realty@goc.example'), phone: '' },
      { name: 'GOC Ventures', role: 'Investment', email: ph('ventures@goc.example'), phone: '' },
      { name: 'People', role: 'Careers and applications', email: ph('careers@goc.example'), phone: '' },
      { name: 'Press', role: 'Media enquiries', email: ph('press@goc.example'), phone: '' },
      { name: 'Procurement', role: 'Suppliers and partners', email: ph('suppliers@goc.example'), phone: '' }
    ]
  },

  /* ── Legal ──────────────────────────────────────────────────── */
  legal: {
    privacy: {
      title: 'Privacy Policy',
      updated: ph('Date to be confirmed'),
      lede: 'What this site collects, why, and how long it is kept. This policy is a working draft and has not been reviewed by counsel.',
      sections: [
        { h: 'What we collect', p: ['This site collects only what you type into a form. That is your name, company, email address, telephone number where given, the enquiry type you select, and your message.','A job application additionally collects the file you attach and the links you provide.','We do not use advertising cookies and we do not run third-party analytics on this site.'] },
        { h: 'Why we collect it', p: ['To answer your enquiry, or to consider your application. Nothing more.','We do not sell personal data and we do not share it with third parties for marketing.'] },
        { h: 'How long we keep it', p: [ph('Retention period to be confirmed by counsel.'), 'Applications are held on file so that we can come back to them when a role opens.'] },
        { h: 'Your rights', p: ['You may ask what we hold about you, ask for it to be corrected, or ask for it to be deleted. Write to the group office and we will act on it.'] },
        { h: 'Cookies', p: ['This site sets no tracking cookies. Your cookie choice and your session preferences are held in the browser for the session only.'] },
        { h: 'Contact', p: ['Write to the group office at the registered address, or to the email address given on the contact page.'] }
      ]
    },
    terms: {
      title: 'Terms of Use',
      updated: ph('Date to be confirmed'),
      lede: 'The terms on which this site is made available. This is a working draft and has not been reviewed by counsel.',
      sections: [
        { h: 'About this site', p: ['This site is published by Goyal Group of Companies for information about the group and its companies.'] },
        { h: 'No offer', p: ['Nothing on this site is an offer of securities, an invitation to invest, or advice of any kind. The group is privately held.'] },
        { h: 'Accuracy', p: ['Information is published in good faith and may be changed without notice. Figures marked as placeholders have not been verified and must not be relied upon.'] },
        { h: 'Intellectual property', p: ['The GOC wordmark, the names of the group companies and the contents of this site belong to the group unless stated otherwise. Media assets may be used under the terms set out on the media kit page.'] },
        { h: 'Links', p: ['Where this site links to a third party we are not responsible for that site or its contents.'] },
        { h: 'Governing law', p: [ph('Governing law and jurisdiction to be confirmed by counsel.')] }
      ]
    },
    conduct: {
      title: 'Code of Conduct',
      updated: ph('Date to be confirmed'),
      lede: 'The standard every person working for the group is held to, and may hold the group to in return.',
      sections: [
        { h: 'Honesty in trade', p: ['We state the specification accurately and we hold the price agreed. Where we have made an error we say so before the customer finds it.','We do not misrepresent material, origin or availability to win an order.'] },
        { h: 'Terms and payment', p: ['We settle to the agreed term without being chased. Where we cannot meet a term we give notice before it falls due.','We expect the same of those we trade with, and we ask for it directly rather than through intermediaries.'] },
        { h: 'Gifts and inducements', p: ['No person acting for the group may offer or accept an inducement to place, keep or direct business.','Ordinary courtesies of the trade are permitted. Anything that would embarrass the group if it were published is not.'] },
        { h: 'Conflicts of interest', p: ['Any personal interest in a counterparty, supplier or competitor must be declared in writing to the group office.'] },
        { h: 'People at work', p: ['No child or forced labour, at our premises or at any tier we control.','Safety standards on the floor are not negotiable against a delivery date.','Harassment of any kind ends the relationship.'] },
        { h: 'Raising a concern', p: ['Any concern may be raised with the group office or directly with the audit committee. Concerns raised in good faith will not be held against the person raising them.', ph('Whistleblower contact route to be confirmed.')] }
      ]
    }
  },

  /* ── Footer ─────────────────────────────────────────────────── */
  footer: {
    columns: [
      { heading: 'Group', links: [
        { label: 'About the group', href: '/group/' },
        { label: 'Legacy and heritage', href: '/legacy/' },
        { label: 'Leadership', href: '/leadership/' },
        { label: 'Board of directors', href: '/board/' },
        { label: 'Suppliers and partners', href: '/suppliers/' }
      ]},
      { heading: 'Businesses', links: [
        { label: 'NK Sales Centre', href: '/businesses/nk-sales-centre/' },
        { label: 'Anton', href: '/businesses/anton/' },
        { label: 'GOC Realty', href: '/businesses/goc-realty/' },
        { label: 'GOC Ventures', href: '/businesses/goc-ventures/' },
        { label: 'All businesses', href: '/businesses/' }
      ]},
      { heading: 'Resources', links: [
        { label: 'Newsroom', href: '/newsroom/' },
        { label: 'Investors', href: '/investors/' },
        { label: 'Media kit', href: '/media-kit/' },
        { label: 'Responsibility', href: '/responsibility/' },
        { label: 'Sustainability', href: '/sustainability/' },
        { label: 'Careers', href: '/careers/' }
      ]}
    ],
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy/' },
      { label: 'Terms of Use', href: '/terms/' },
      { label: 'Code of Conduct', href: '/code-of-conduct/' }
    ]
  }
};

module.exports = { site, ph, FOUNDED, YEARS };
