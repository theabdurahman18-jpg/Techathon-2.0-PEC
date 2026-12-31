/**
 * ============================================================
 *  MASTER CONTENT CONFIG — TECHATHON X 2.0 (All Editable Here)
 * ============================================================
 *  Combines verified TECHATHON X 2.0 details with actual
 *  TECHATHON X'26 videos, poster, and real sponsor/partner logos.
 */

export const SITE_META = {
  title: 'TECHATHON X 2.0 | Enter The Hidden Leaf Village',
  description:
    'TECHATHON X 2.0 — 24 Hours National Level Hackathon organized by the Department of Artificial Intelligence and Data Science, Prathyusha Engineering College. February 25 & 26, 2027.',
};

export const EVENT_INFO = {
  eventName: 'TECHATHON X 2.0',
  editionStamp: '第二回 • 木ノ葉',
  eventType: '24 Hours National Level Hackathon',
  college: 'Prathyusha Engineering College',
  collegeSubtitle:
    '(An Autonomous Institution) • Approved by AICTE & Affiliated to Anna University • NAAC "A+" • NBA Accredited',
  department: 'Department of Artificial Intelligence and Data Science',
  datesDisplay: 'February 25 & 26, 2027',
  shortDates: 'FEB 25–26, 2027',
  targetDateISO: '2027-02-25T09:00:00+05:30',
  theme: 'Naruto – The Hidden Leaf Village',
  tagline: 'Step Into The Hidden Leaf Village.',
  motto: 'Ideate. Develop. Deploy.',
  closingTagline: 'Showcase Your Talent. Win Big!',
  squadLimits: '2–3 Members',
  venueShort: 'Venue Details Will Be Announced Soon',
  address: 'Prathyusha Engineering College, Poonamallee-Thiruvallur Road, Tamil Nadu 602025',
  mapsUrl: 'https://maps.app.goo.gl/pQz1anqmFB9tgDjJA',
  contactEmail: 'techathonx2k26.pec@gmail.com',
  whatsappGroupUrl: 'https://chat.whatsapp.com/JsjLzazLOwAHy8Qkf3Hyx9?s=sh&p=a&iam=2',
  instagramUrl: 'https://www.instagram.com/techathonx_2.0?utm_source=qr&evlk=MjM2c29yN3RyenY0',
  registrationFee: '₹400 per team (External) / ₹300 per team (Internal)',
  registrationDeadline: 'Will Be Announced Soon',
  googleFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSfsMrDkbu2yRgmGx0qnN9wTh-Tr-XuV-_Tr7_dxS4BNyqw9ow/viewform?usp=header',
  enquiryEndpoint: '', // Optional: paste FormSubmit/API URL for live email sending
  googleSheetCsvUrl:
    'https://docs.google.com/spreadsheets/d/1n4P9I4AXTji-firgAt8BlHhThfWEh7plCZwNDTRL6EY/export?format=csv&gid=1556703749',
  passVerificationEndpoint: 'https://script.google.com/macros/s/AKfycbx94QxVsF0tdFZRQ4hBBPL9I5xwUL4QTuRrC7tMqctbzes2VAgdWubASJjk7DbXb6g/exec',
};

export const ASSETS = {
  techathonLogo: '/assets/techathon-logo.png',
  pecLogo: '/assets/pec-logo.png',
  googleFormQr: '/assets/google-form-qr.png',
  poster2027: '/assets/techathon-poster.jpg',
  poster2026: '/partners/poster-2026.png',
  dojoNightArt: '/art/arena-dojo-night.jpg',
  heroArt: '/art/hero-eclipse-village.jpg',
  narutoHero: '/assets/naruto.webp',
  collegeMusic: '/audio/konoha-instrumental.wav',
};

// REAL videos from Prathyusha Engineering College & TECHATHON X'26!
export const VIDEO_REELS = [
  {
    id: 'campus',
    tag: 'CAMPUS FILM',
    title: 'Prathyusha Engineering College',
    subtitle: 'Inside our sprawling Autonomous campus in Thiruvallur, Tamil Nadu',
    duration: 'Campus Showcase',
    src: 'https://techathonx2k26-pec.vercel.app/videos/collegevideo.mp4',
    poster: '/art/arena-dojo-night.jpg',
    useInstrumentalMusic: true,
  },
  {
    id: 'aftermovie',
    tag: "TECHATHON X'26",
    title: "TECHATHON X'26 Highlights",
    subtitle: 'Relive the energy, builders, and breakthrough moments from our 2026 edition',
    duration: 'Official Event Film',
    src: '/assets/techathon-highlights-2026.mp4',
    poster: '/partners/poster-2026.png',
    useInstrumentalMusic: false,
  },
];

// REAL Sponsor, Company, Community & Accreditation Logos downloaded locally!
export const PARTNER_LOGOS_ROW_1 = [
  { name: 'Devfolio', src: '/partners/devfolio.png' },
  { name: 'ETHIndia', src: '/partners/ethindia.png' },
  { name: 'Polygon', src: '/partners/polygon.png' },
  { name: 'Google Developer Groups', src: '/partners/gdg.png' },
  { name: 'IEEE', src: '/partners/ieee.png' },
  { name: 'DeepAI', src: '/partners/deepai.png' },
  { name: 'IDEA Lab', src: '/partners/idealab.png' },
];

export const PARTNER_LOGOS_ROW_2 = [
  { name: 'AICTE', src: '/partners/aicte.jpeg' },
  { name: 'Anna University', src: '/partners/anna-university.png' },
  { name: 'AU Research', src: '/partners/au-research.png' },
  { name: 'Autonomous', src: '/partners/autonomous.png' },
  { name: 'NAAC A+', src: '/partners/naac.png' },
  { name: 'NBA Accredited', src: '/partners/nba.jpg' },
  { name: 'IIC', src: '/partners/iic.png' },
  { name: 'NSS', src: '/partners/nss.jpeg' },
  { name: 'YRC', src: '/partners/yrc.jpg' },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Story' },
  { id: 'cinema', label: 'Videos' },
  { id: 'legacy', label: "X'26" },
  { id: 'domains', label: 'Missions' },
  { id: 'journey', label: 'Journey' },
  { id: 'prizes', label: 'Prizes' },
  { id: 'register', label: 'Register' },
];

export const ANNOUNCEMENTS = [
  'THE GATES OF KONOHA ARE OPEN — TECHATHON X 2.0 REGISTRATIONS LIVE',
  'FEBRUARY 25 & 26, 2027 • 24-HOUR NATIONAL LEVEL HACKATHON',
  '6 ELEMENTAL MISSION DOMAINS • SQUAD SIZE: 2–4 SHINOBI',
  "WATCH ACTUAL TECHATHON X'26 & CAMPUS FILMS BELOW",
  'TROPHIES • INTERNSHIPS • TECHNICAL KITS • CERTIFICATES',
  'PRATHYUSHA ENGINEERING COLLEGE • DEPT. OF AI & DS',
];

export const LEGACY_COPY = {
  eyebrow: "CHAPTER 3 // TECHATHON X'26 LEGACY",
  heading: 'Memorable Moments From Our 2026 Edition',
  subhead:
    'On March 4th & 5th, 2026, innovators gathered across 6 domains for an unforgettable 24-hour sprint at Prathyusha Engineering College. Now the saga evolves into TECHATHON X 2.0.',
  highlights: [
    { value: '24 HRS', label: 'Continuous National Sprint' },
    { value: '06', label: 'Innovation Domains' },
    { value: '30K+', label: "2026 Prize Pool Legacy" },
    { value: '17+', label: 'Partners & Campus Bodies' },
  ],
  moments: [
    {
      title: '24-Hour Build Energy',
      tag: 'MARCH 4–5, 2026',
      desc: 'Student squads engineered functional prototypes overnight with roaming industry mentors and live checkpoints.',
    },
    {
      title: 'National Community Spirit',
      tag: 'INTER-COLLEGIATE',
      desc: 'Multidisciplinary teams from colleges collaborated, pitched live prototypes, and competed for trophies and internships.',
    },
  ],
};

export const DOMAINS = [
  {
    id: 'artificial-intelligence',
    number: '01',
    title: 'Artificial Intelligence',
    rank: 'S-RANK',
    kanji: '知能',
    element: 'Fire Style • Katon',
    color: '#FF6B1A',
    subtitle: 'Chakra Intelligence & Autonomous Systems',
    shortDesc: 'Generative AI, predictive models, computer vision, and intelligent automation.',
    brief:
      'Channel the precision of Sage Mode into machine intelligence. Build AI systems—from computer vision and NLP to autonomous agents and edge inference—that amplify human capability with speed and accuracy.',
    objectives: [
      'Generative AI & Multimodal Assistants',
      'Predictive Analytics & Decision Intelligence',
      'Computer Vision & Edge AI Deployments',
      'Responsible, Explainable AI Systems',
    ],
    icon: 'cpu',
  },
  {
    id: 'ar-vr',
    number: '02',
    title: 'AR / VR',
    rank: 'A-RANK',
    kanji: '幻術',
    element: 'Lightning Style • Raiton',
    color: '#38BDF8',
    subtitle: 'Immersive Dimensional Portals',
    shortDesc: 'Spatial computing, WebXR experiences, interactive simulations, and mixed reality.',
    brief:
      'Step beyond physical boundaries like a Space-Time Ninjutsu. Design immersive AR/VR applications for education, industrial training, virtual collaboration, or interactive storytelling.',
    objectives: [
      'WebXR & Spatial Computing Interfaces',
      'Interactive Training & Skill Simulators',
      'AR Navigation & Real-Time Overlays',
      'Accessible Mixed-Reality Experiences',
    ],
    icon: 'glasses',
  },
  {
    id: 'sustainability',
    number: '03',
    title: 'Sustainability',
    rank: 'A-RANK',
    kanji: '木遁',
    element: 'Wood Style • Mokuton',
    color: '#34D399',
    subtitle: 'Guardians of the Hidden Leaf',
    shortDesc: 'Clean-tech, smart agriculture, energy optimization, and climate resilience.',
    brief:
      'Inspired by the Will of Fire and Wood Style, engineer sustainable solutions that monitor resources, reduce waste, optimize renewable energy, and empower greener communities.',
    objectives: [
      'Smart Energy & Carbon Footprint Tracking',
      'Precision Agriculture & Water Conservation',
      'Circular Economy & Waste Management Tech',
      'Climate Resilience & Disaster Readiness',
    ],
    icon: 'leaf',
  },
  {
    id: 'fintech',
    number: '04',
    title: 'Fintech',
    rank: 'S-RANK',
    kanji: '暗号',
    element: 'Earth Style • Doton',
    color: '#DC2626',
    subtitle: 'Digital Vaults & Trust Networks',
    shortDesc: 'Secure financial tools, fraud defense systems, and inclusive digital payments.',
    brief:
      'Guard digital economies with Anbu-grade encryption and real-time threat detection. Create transparent financial tools, micro-lending platforms, or intelligent personal finance companions.',
    objectives: [
      'Real-Time Fraud & Anomaly Detection',
      'Financial Inclusion & Micro-Finance Tools',
      'Secure Digital Identity & Verification',
      'Smart Budgeting & Algorithmic Insights',
    ],
    icon: 'shield',
  },
  {
    id: 'open-innovation',
    number: '05',
    title: 'Open Innovation',
    rank: 'SPECIAL',
    kanji: '秘術',
    element: 'Wind Style • Futon',
    color: '#E6B34B',
    subtitle: 'Unbounded Shinobi Invention',
    shortDesc: 'Cross-disciplinary ideas in hardware, civic tech, edtech, or developer tools.',
    brief:
      'True shinobi adapt to any battlefield. If your breakthrough spans multiple domains—from smart campus tools and accessibility tech to developer productivity—this scroll is yours to write.',
    objectives: [
      'Civic Tech & Smart Campus Solutions',
      'EdTech & Peer Learning Platforms',
      'Accessibility & Assistive Technologies',
      'Developer Tooling & Open-Source Utilities',
    ],
    icon: 'sparkles',
  },
  {
    id: 'healthcare',
    number: '06',
    title: 'Healthcare',
    rank: 'S-RANK',
    kanji: '医療',
    element: 'Water Style • Suiton',
    color: '#F472B6',
    subtitle: 'Medical Ninjutsu & Healing Tech',
    shortDesc: 'Diagnostics, remote monitoring, mental wellness, and emergency response tech.',
    brief:
      'Channel the precision of Medical Ninjutsu. Build solutions that accelerate early screening, streamline hospital workflows, support mental health, or connect patients in remote areas to care.',
    objectives: [
      'Early Screening & Diagnostic Assistance',
      'Remote Patient Monitoring & Telehealth',
      'Mental Wellness & Preventive Care Apps',
      'Emergency Triage & Hospital Workflow Tech',
    ],
    icon: 'heart',
  },
];

export const JOURNEY_STEPS = [
  { id: 'j1', dayKey: 'day1', day: 'DAY 01', time: '08:00 AM', code: 'GATE 01', title: 'Village Arrival & Squad Check-In', desc: 'ID verification, shinobi badge issue, and Konoha mission kit pickup.' },
  { id: 'j2', dayKey: 'day1', day: 'DAY 01', time: '09:30 AM', code: 'GATE 02', title: "Hokage's Opening Ceremony", desc: 'Leadership keynote, Department of AI & DS address, and official mission briefing.' },
  { id: 'j3', dayKey: 'day1', day: 'DAY 01', time: '11:00 AM', code: 'MISSION', title: '24-Hour Battle Begins', desc: 'Coding starts across all 6 domains. Roaming mentors unlock in the afternoon.' },
  { id: 'j4', dayKey: 'day1', day: 'DAY 01', time: '01:30 PM', code: 'RAMEN', title: 'Networking Lunch', desc: 'Recharge and exchange strategies with fellow builders and mentors.' },
  { id: 'j5', dayKey: 'day1', day: 'DAY 01', time: '04:30 PM', code: 'MENTOR', title: 'Evening Refreshment & Mentor Walk', desc: 'Quick break paired with technical feedback rounds at squad tables.' },
  { id: 'j6', dayKey: 'day1', day: 'DAY 01', time: '07:30 PM', code: 'CAMP', title: 'Dinner Break', desc: 'Evening meal before entering the overnight engineering sprint.' },
  { id: 'j7', dayKey: 'day1', day: 'DAY 01', time: '08:00 PM', code: 'REVIEW I', title: 'Chunin Checkpoint (Review I)', desc: 'First technical evaluation validating architecture, feasibility, and progress.' },
  { id: 'j8', dayKey: 'day2', day: 'DAY 02', time: '12:00 AM', code: 'NIGHT', title: 'Midnight Refreshment', desc: 'Fuel up during the deepest build phase of the 24-hour journey.' },
  { id: 'j9', dayKey: 'day2', day: 'DAY 02', time: '04:30 AM', code: 'DAWN', title: 'Pre-Dawn Refreshment', desc: 'Integration sprint, bug squashing, and deployment checks.' },
  { id: 'j10', dayKey: 'day2', day: 'DAY 02', time: '06:00 AM', code: 'DEPLOY', title: 'Dawn Sprint & Deployment', desc: 'Freeze core features, record backup demos, and finalize pitch decks.' },
  { id: 'j11', dayKey: 'day2', day: 'DAY 02', time: '08:30 AM', code: 'BREAK', title: 'Morning Breakfast', desc: 'Final recharge ahead of live jury evaluations.' },
  { id: 'j12', dayKey: 'day2', day: 'DAY 02', time: '11:30 AM', code: 'FINAL', title: 'Hackathon Ends & Live Pitches', desc: 'Submissions lock. Squads present working prototypes to judges.' },
  { id: 'j13', dayKey: 'day2', day: 'DAY 02', time: '12:30 PM', code: 'HOKAGE', title: 'Final Judgment & Awards', desc: 'Valedictory ceremony, results announcement, trophies & prize distribution.' },
];

export const PRIZES = [
  {
    rank: '02',
    label: 'RUNNERS UP',
    shinobiRank: 'JONIN HONORS',
    reward: 'Certificate of Merit & Technical Kits',
    color: '#A3B0C2',
    featured: false,
  },
  {
    rank: '01',
    label: 'CHAMPIONS',
    shinobiRank: 'HOKAGE CROWN',
    reward: 'TECHATHON X Trophy & Internship Opportunities',
    cash: 'Grand Prize Coming Soon',
    color: '#FF9F1C',
    featured: true,
  },
  {
    rank: '03',
    label: '3RD PLACE',
    shinobiRank: 'CHUNIN HONORS',
    reward: 'Certificate of Merit & Goodies',
    color: '#E6B34B',
    featured: false,
  },
];

export const GUILD_MEMBERS = {
  judges: [
    { id: 'j1', badge: 'KAGE', name: 'Coming Soon', role: 'Panelist Details Will Be Announced Soon', track: 'AI & Data Science' },
    { id: 'j2', badge: 'KAGE', name: 'Coming Soon', role: 'Panelist Details Will Be Announced Soon', track: 'AR/VR & Open Innovation' },
    { id: 'j3', badge: 'KAGE', name: 'Coming Soon', role: 'Panelist Details Will Be Announced Soon', track: 'Fintech & Healthcare' },
    { id: 'j4', badge: 'KAGE', name: 'Coming Soon', role: 'Panelist Details Will Be Announced Soon', track: 'Sustainability & Impact' },
  ],
  mentors: [
    { id: 'm1', badge: 'JONIN', name: 'Coming Soon', role: 'Mentor Details Will Be Announced Soon', track: 'GenAI & MLOps' },
    { id: 'm2', badge: 'JONIN', name: 'Coming Soon', role: 'Mentor Details Will Be Announced Soon', track: 'Full-Stack & Cloud' },
    { id: 'm3', badge: 'JONIN', name: 'Coming Soon', role: 'Mentor Details Will Be Announced Soon', track: 'UI/UX & Product Pitch' },
    { id: 'm4', badge: 'JONIN', name: 'Coming Soon', role: 'Mentor Details Will Be Announced Soon', track: 'Security & Fintech' },
  ],
};

export const RULES = [
  { code: 'I', title: 'Squad Size', text: 'Each squad must strictly consist of 2 to 4 members, including the Squad Leader. One participant per squad.' },
  { code: 'II', title: 'Eligibility & ID', text: 'Open to undergraduate and postgraduate students across India (final rules will be announced in the official brochure). Valid college ID card is mandatory.' },
  { code: 'III', title: 'Problem Statements', text: 'Official problem statements are revealed at event commencement across all six mission domains.' },
  { code: 'IV', title: 'Originality', text: 'All prototypes must be built during the 24-hour window. Open-source libraries are allowed with credit. Plagiarism results in disqualification.' },
  { code: 'V', title: 'Judging Decisions', text: 'Evaluated on innovation, technical execution, real-world impact, and pitch clarity. Panel decisions are final and binding.' },
  { code: 'VI', title: 'Campus Conduct', text: 'Maintain respect and decorum. Squads must keep at least one representative at their allotted workspace at all times.' },
];

export const FAQS = [
  { q: 'Who can join TECHATHON X 2.0?', a: 'Undergraduate and postgraduate students from recognized colleges across India in teams of 2 to 3 members.' },
  { q: 'Are meals and refreshments provided?', a: 'Yes! Following our 24-hour tradition, lunch, dinner, breakfast, and periodic refreshments are planned across both days.' },
  { q: 'What is the registration fee?', a: 'The registration fee is ₹400 per team.' },
  { q: 'What should our squad bring?', a: 'Valid college ID cards, laptops, chargers, extension cords, hardware kits if needed, and your best problem-solving mindset.' },
  { q: 'Can we start coding early?', a: 'No — pre-built projects are prohibited. All development happens during the official 24-hour hackathon sprint.' },
];

export const COORDINATORS = {
  faculty: [
    { name: '[Faculty Coordinator 1]', role: 'Convener • Dept. of AI & DS' },
    { name: '[Faculty Coordinator 2]', role: 'Co-Convener • Dept. of AI & DS' },
  ],
  students: [
    { name: 'Datshin Kumar KS', role: 'Overall Coordinator', phone: '7845390496', tel: '7845390496' },
    { name: 'Muhammed M', role: 'Core Coordinator', phone: '7395956186', tel: '7395956186' },
    { name: 'Neeleash VC', role: 'Core Coordinator', phone: '7395989526', tel: '7395989526' },
  ],
};
