export const CV_PDF_URL = '/assets/aistudio/CV-Clarice-Dorien_f0162f37.pdf';
export const DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1-FMMCveu0E_kRpzt2zqcsyFWXGtVikQQ';

export type RoomId = 'design' | 'uiux' | 'social' | 'video' | 'certificates';

export const ROOM_ORDER: RoomId[] = [
  'design',
  'uiux',
  'social',
  'video',
  'certificates',
];

export interface RoomMeta {
  id: RoomId;
  num: string;
  navLabel: string;
  pillLabel: string;
  tabLabel: string;
  kicker: string;
  headline: string;
  enterLink: string;
  hintFocus: string;
  hintWalk: string;
  pillCta: string;
  roomPhrase: string;
  listHeading: string;
  exploreHeading: string;
  veilBg: string;
  badgePrefix: string;
}

export const ROOMS_META: Record<RoomId, RoomMeta> = {
  design: {
    id: 'design',
    num: '01',
    navLabel: 'Design',
    pillLabel: '01 · DESIGN',
    tabLabel: 'DESIGN',
    kicker: 'ROOM 01 · GRAPHIC DESIGN, MASCOT & ILLUSTRATION',
    headline: 'DESIGN WORKS',
    enterLink: 'VIEW ALL DESIGN →',
    hintFocus: 'Click the artwork to open case study',
    hintWalk: 'Click any design work to look closer',
    pillCta: 'OPEN CASE STUDY',
    roomPhrase: 'design room',
    listHeading: 'CLARICE DORIEN — DESIGN PORTFOLIO',
    exploreHeading: 'EXPLORE MORE DESIGN WORKS',
    veilBg: '#FFF9EC',
    badgePrefix: 'DESIGN',
  },
  uiux: {
    id: 'uiux',
    num: '02',
    navLabel: 'Web & UI/UX',
    pillLabel: '02 · WEB & UI/UX',
    tabLabel: 'WEB & UI/UX',
    kicker: 'ROOM 02 · WEBSITE BUILDING & FIGMA PROTOTYPING',
    headline: 'WEB & UI / UX',
    enterLink: 'VIEW ALL UI/UX →',
    hintFocus: 'Click the frame to open UI/UX prototype brief',
    hintWalk: 'Click any Figma or web frame to look closer',
    pillCta: 'OPEN PROTOTYPE',
    roomPhrase: 'web & UI/UX room',
    listHeading: 'CLARICE DORIEN — WEB & UI/UX FIGMA',
    exploreHeading: 'EXPLORE MORE WEB & UI/UX',
    veilBg: '#F4F2FA',
    badgePrefix: 'UI/UX',
  },
  social: {
    id: 'social',
    num: '03',
    navLabel: 'Social Media',
    pillLabel: '03 · SOCIAL MEDIA',
    tabLabel: 'SOCIAL',
    kicker: 'ROOM 03 · LILIT ARTWEAR · @KARIRDOSENCOM · @MORRISDOGFOOD',
    headline: 'SOCIAL MEDIA',
    enterLink: 'VIEW ALL CAMPAIGNS →',
    hintFocus: 'Click to open content calendar & strategy',
    hintWalk: 'Click any brand feed or planner to look closer',
    pillCta: 'OPEN CAMPAIGN',
    roomPhrase: 'social media room',
    listHeading: 'CLARICE DORIEN — SOCIAL MEDIA & CALENDARS',
    exploreHeading: 'EXPLORE MORE SOCIAL CAMPAIGNS',
    veilBg: '#FFF4EA',
    badgePrefix: 'SOCIAL',
  },
  video: {
    id: 'video',
    num: '04',
    navLabel: 'Video',
    pillLabel: '04 · VIDEO',
    tabLabel: 'VIDEO',
    kicker: 'ROOM 04 · AI FILMS, COMMERCIALS & MOTION GRAPHICS',
    headline: 'VIDEO & MOTION',
    enterLink: 'VIEW ALL VIDEOS →',
    hintFocus: 'Click to open film breakdown & Drive video',
    hintWalk: 'Click any film frame or motion reel to look closer',
    pillCta: 'OPEN VIDEO BRIEF',
    roomPhrase: 'video room',
    listHeading: 'CLARICE DORIEN — VIDEO & AI MOTION',
    exploreHeading: 'EXPLORE MORE VIDEOS & REELS',
    veilBg: '#F6EFE8',
    badgePrefix: 'VIDEO',
  },
  certificates: {
    id: 'certificates',
    num: '05',
    navLabel: 'Certificates',
    pillLabel: '05 · CERTIFICATES',
    tabLabel: 'CERTIFICATES',
    kicker: 'ROOM 05 · AWARDS, HONORS & CREDENTIALS',
    headline: 'CERTIFICATES',
    enterLink: 'VIEW ALL CERTIFICATES →',
    hintFocus: 'Click the frame to open certificate',
    hintWalk: 'Click any certificate to look closer',
    pillCta: 'OPEN CERTIFICATE',
    roomPhrase: 'certificates room',
    listHeading: 'CLARICE DORIEN — CERTIFICATES & AWARDS',
    exploreHeading: 'MORE CERTIFICATES & AWARDS',
    veilBg: '#FDF5F3',
    badgePrefix: 'CERT',
  },
};

export const PROFILE = {
  name: 'Clarice Dorien',
  headline: 'CLARICE DORIEN',
  role: 'Content Creator & Visual / UI-UX Designer',
  location: 'Bali, Indonesia',
  phone: '+62 878 9068 3797',
  email: 'claricedorien@gmail.com',
  summary:
    'Creative Business Digital student and professional model with hands-on experience in content creation, graphic design, UI/UX design for websites and mobile apps, video editing and social media management. Skilled at turning ideas into consistent, user-friendly visuals with Figma, Adobe, Canva and CapCut, backed by a strong foundation in public speaking and creative strategy.',
  education: {
    degree: 'Business Digital',
    school: 'PIB College, Bali',
    graduation: 'Expected Graduation: 2029',
  },
  languages: ['Indonesian — Native', 'English', 'Mandarin Chinese'],
  expertise: [
    'Digital Marketing',
    'Social Media Management',
    'Branding & Visual Identity',
    'UI/UX Design (Web & Mobile Apps)',
    'Graphic Design',
    'Video Editing',
    'Copywriting',
    'SEO',
    'Public Speaking',
  ],
  tools: [
    'Figma (UI/UX & Prototyping)',
    'Adobe Creative Suite',
    'Canva',
    'CapCut (Video Editing)',
    'Website Design & Building',
    'Microsoft Office',
  ],
} as const;

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  bullets: string[];
}

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Social Media Specialist (Freelance)',
    org: '@morrisdogfood & @karirdosencom',
    period: '2026',
    bullets: [
      'Content Production: Handled end-to-end daily posts, from shooting to video editing and graphic design.',
      'Copywriting: Wrote engaging captions and scripts tailored to each target audience.',
      'Brand Identity: Built consistent visual assets and layouts to strengthen brand presence.',
    ],
  },
  {
    role: 'Volunteer Gallery Sitter',
    org: 'Nuanu Creative City, Bali',
    period: '2026',
    bullets: [
      'Welcomed and assisted visitors with information on exhibitions and artworks.',
      'Managed front-desk operations, tracking visitor traffic and handling inquiries.',
    ],
  },
  {
    role: 'Event Committee',
    org: 'Archipelagos Entertainment',
    period: '2026',
    bullets: [
      'Talent Management: Coordinated model schedules, placements and runway flow.',
      'Backstage & Quality Control: Ran backstage so every model was show-ready, on time and on-brand.',
    ],
  },
  {
    role: 'Hostess',
    org: 'Desa Kitsune Bali Canggu & Luna Beach Club',
    period: '2026',
    bullets: [
      'Created a warm, professional first impression for every guest and handled complaints and long waiting lists calmly and politely.',
    ],
  },
  {
    role: 'Modeling Coach',
    org: 'JF Art and Modeling School, Jakarta',
    period: '2023 – 2025',
    bullets: [
      'Taught basic and intermediate classes in modeling, public communication and fashion exploration.',
    ],
  },
];

export const ORG_EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Media Creative Coordinator & PIC of Publication and Documentation',
    org: 'Bizception 2026 — HIMA Hi-Biz, PIB College',
    period: '2026',
    bullets: [
      'Led the media creative team, overseeing all visuals from concept to publication.',
      'Designed posters, social media feeds and promo materials with Adobe and Canva.',
      'Managed event documentation and edited promo and recap videos in CapCut.',
    ],
  },
  {
    role: 'News Anchor',
    org: 'YOUTH NDC, Jakarta',
    period: '2024',
    bullets: [
      'Presented weekly church welcome and announcement videos with clear, energetic delivery.',
    ],
  },
  {
    role: 'Product & Logo Design Publication',
    org: 'EUPHORIA (Metho Cup 2023), Methodist Jakarta',
    period: '2023',
    bullets: [
      'Designed the event logo, souvenirs and branding materials, and supported merchandise sales.',
    ],
  },
];

export const AWARDS = [
  {
    title: '3rd Place, National Business Plan Competition 2026 (CrewReady)',
    detail: 'PT. IndoApps Solusindo · Politeknik Internasional Bali',
    date: '2026',
  },
  {
    title: '2nd Place, Poster Design Competition (Best Visual Design)',
    detail: 'VOCREATION 2026, PELITA National Annual Talent Competition, Makassar',
    date: 'Oct 2026',
  },
  {
    title: 'Finalist, APAC Strategic Risk Case Competition 2026',
    detail: 'ISRM & AcademyGlobal (AG) · Verified on Credly',
    date: 'Apr 2026',
  },
  {
    title: 'First Prize, International Children’s Painting Competition',
    detail: 'Get off to a Tiger Start! · Ningbo Library, China',
    date: 'Apr 2022',
  },
] as const;

export interface RelatedLink {
  label: string;
  url: string;
  kind: string;
}

export const SOCIAL_MEDIA_CALENDARS: RelatedLink[] = [
  {
    label: 'Template Calendar & Content Planner (@Clarice)',
    url: 'https://docs.google.com/spreadsheets/d/1EkXw5S0b-cAqKe-8bo9tIA1YTL3noimFxi3ujs2m6tA/edit?usp=sharing',
    kind: 'Google Sheets',
  },
  {
    label: 'CP 2026 — @KARIRDOSENCOM',
    url: 'https://docs.google.com/spreadsheets/d/1k4y5NhHbrJLXmuGWmuk5H2uWgRJdnqgrEQUIcqoYuB4/edit?usp=sharing',
    kind: 'Google Sheets',
  },
  {
    label: 'CP 2026 — @MORRISDOGFOOD',
    url: 'https://docs.google.com/spreadsheets/d/1SMAdI6oH1F9bFtv0zjnubfeBJ3LdSZiXI8RdTAuh4gc/edit?usp=sharing',
    kind: 'Google Sheets',
  },
  {
    label: 'Draf Content Plan XYZ Team',
    url: 'https://docs.google.com/spreadsheets/d/1Plh3eakm_2N_KkPe9tXFNTuZLG1dXpk7Zau9RwuYsfA/edit?usp=sharing',
    kind: 'Google Sheets',
  },
  {
    label: 'SISI Bali Agency — Content Folder',
    url: 'https://drive.google.com/drive/folders/1xN01z43VgUfEcQUapTGcOXRCkgcHLquy',
    kind: 'Drive Folder',
  },
  {
    label: 'Video & AI Reels Portfolio Folder',
    url: 'https://drive.google.com/drive/folders/18WS4XcD-5gCq2N5y0UmEeU-e0qfVUrCT',
    kind: 'Drive Folder',
  },
];

export interface BoardSpec {
  variant: 'figma-web' | 'figma-mobile' | 'sheet-calendar' | 'crewready-live';
  accent: string;
  bgTint: string;
  frameTag: string;
  metrics: string[];
  columns: string[];
}

export interface PortfolioWork {
  index: number;
  room: RoomId;
  title: string;
  shortLabel: string;
  role: string;
  client: string;
  year: string;
  discipline: string;
  imageUrl: string;
  driveUrl: string;
  actionLabel?: string;
  boardSpec?: BoardSpec;
  relatedLinks?: RelatedLink[];
  description: string;
  context: string;
  deliverables: string[];
  tools: string[];
  scopes: string[];
}

/* ---------------- ROOM 01: PORTFOLIO DESIGN ---------------- */
export const DESIGN_WORKS: readonly PortfolioWork[] = [
  {
    index: 0,
    room: 'design',
    title: 'Sinergi Negeri Poster',
    shortLabel: '2ND PLACE · VOCREATION 2026',
    role: '2nd Place, Best Visual Design',
    client: 'PELITA National Competition',
    year: 'Oct 2026',
    discipline: 'Illustration & Poster',
    imageUrl: '/assets/drive/works/01_vocreation_sinergi.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1sp1Ty1FMucUat0W-VoY3vWO5Bo6BrCjf/view',
    description:
      'Award-winning digital illustration poster titled "Sinergi Negeri" for VOCREATION 2026, awarded 2nd Place for Best Visual Design at the PELITA National Annual Talent Competition in Makassar.',
    context:
      'Depicts a creator reaching across colorful puzzle pieces symbolizing multidisciplinary collaboration—art, coding, culinary, healthcare, engineering, and robotics uniting for Indonesia’s future.',
    deliverables: ['Illustrated Poster', 'Concept Art', 'Exhibition Print'],
    tools: ['Digital Painting', 'Adobe Creative Suite', 'Canva'],
    scopes: ['Character Illustration', 'Visual Storytelling', 'Award Entry'],
  },
  {
    index: 1,
    room: 'design',
    title: 'Bizception 2026 Invite',
    shortLabel: 'EVENT IDENTITY · PIB COLLEGE',
    role: 'Media Creative Coordinator & PIC',
    client: 'HIMA Hi-Biz, PIB College',
    year: '2026',
    discipline: 'Event Branding',
    imageUrl: '/assets/drive/works/02_bizception_invite.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1oSeGbGdAwPNfoV3m3oqwSFyiZwdfBsOy/view',
    relatedLinks: [
      {
        label: 'Full Bizception Assets Folder',
        url: 'https://drive.google.com/drive/folders/1QCrlMsIL1HSH4dUMgAoZ2x1RjZ_ZDME4',
        kind: 'Drive Folder',
      },
      {
        label: 'Photobooth & Live Borders',
        url: 'https://drive.google.com/drive/folders/1hObwmDLYKZ6Zk7LkzKCuehEm9tHvddnk',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Official digital invitation and event key visual for Bizception 2026 ("Turning Ideas to Impact") hosted by PIB College & HIMA Hi-Biz, integrating QR registration, custom iconography, and the Bizi mascot.',
    context:
      'Produced as part of a full visual identity package covering backdrops, 600×70cm banners, photobooth editorial frames, live stream borders, MC cue cards, and social media feeds.',
    deliverables: ['Invitation Visual', 'Event Banner', 'Photobooth Frame'],
    tools: ['Adobe Creative Suite', 'Canva', 'CorelDRAW'],
    scopes: ['Creative Direction', 'Publication Design', 'Team Leadership'],
  },
  {
    index: 2,
    room: 'design',
    title: 'Bizi Robot Mascot',
    shortLabel: 'CHARACTER TURNAROUND SHEET',
    role: 'Mascot & Character Designer',
    client: 'Bizception 2026, PIB College',
    year: '2026',
    discipline: 'Mascot Design',
    imageUrl: '/assets/drive/works/03_bizi_mascot.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1gQrNZxi5KqXmJUYAp0uW2ZCmUdTgVOvQ/view',
    relatedLinks: [
      {
        label: 'Post Mascot Assets Folder',
        url: 'https://drive.google.com/drive/folders/1g8B3212zI_WYr-zG3Fm6TT6x9nBhHfu3',
        kind: 'Drive Folder',
      },
      {
        label: 'Bizi Stickers Folder',
        url: 'https://drive.google.com/drive/folders/1RlkWBHQskX1Xj68X2ENVTEzJpmK9KT6x',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Multi-angle glossy neon turnaround sheet for Robot Bizi—the friendly mascot representing Bizception 2026 across invitations, certificates, stickers, and event merchandise.',
    context:
      'Built front, side, profile, and rear views to maintain consistent proportions, emblem placement, and cyan-magenta lighting across print, motion, and social deliverables.',
    deliverables: ['Turnaround Sheet', 'Stickers', 'Certificate Character'],
    tools: ['Character Design', 'Adobe Creative Suite', 'CorelDRAW'],
    scopes: ['Mascot Identity', 'Asset Consistency', 'Merch Prep'],
  },
  {
    index: 3,
    room: 'design',
    title: 'Lunière Serum Campaign',
    shortLabel: 'LUXURY SKINCARE AD VISUAL',
    role: 'Visual & Commercial Designer',
    client: 'Lunière (Skincare Concept)',
    year: '2026',
    discipline: 'Commercial Poster',
    imageUrl: '/assets/drive/works/04_luniere_serum.jpg',
    driveUrl:
      'https://drive.google.com/file/d/15WnOEGuA8b523rC5vTF11THKgnYW4Pk8/view',
    description:
      'Commercial skincare campaign poster for Lunière Regenerative Serum featuring dramatic liquid splash compositing, luminous violet lighting, and refined serif display typography.',
    context:
      'Layered studio bottle retouching, specular water rings, and balanced editorial copy ("Elegance in Every Drop") built natively in Adobe Photoshop (PSD).',
    deliverables: ['Product Poster', 'Splash Composite', 'Ad Copy Layout'],
    tools: ['Adobe Photoshop', 'Color Grading', 'Typography'],
    scopes: ['Photo Manipulation', 'Luxury Branding', 'Social Ad'],
  },
  {
    index: 4,
    room: 'design',
    title: 'Glad2Glow Micellar Ad',
    shortLabel: 'PRODUCT MANIPULATION POSTER',
    role: 'Beauty Graphic Designer',
    client: 'Glad2Glow (Campaign Study)',
    year: '2026',
    discipline: 'Beauty Ad Design',
    imageUrl: '/assets/drive/works/05_glad2glow_poster.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1jSd7Hlx8IKxBZpxT3he4e_C0mhCQITok/view',
    description:
      'Fresh, high-impact promotional poster for Glad2Glow Pore Clearing Micellar Water (30% Blueberry), pairing crisp product splashes with talent integration and playful display type.',
    context:
      'Designed in Photoshop with lilac-blueberry tonal harmony, water-refraction compositing, and immediate callout hierarchy for digital beauty advertising.',
    deliverables: ['Promo Poster', 'Talent Composite', 'Product Retouch'],
    tools: ['Adobe Photoshop', 'Canva', 'Layout Design'],
    scopes: ['Commercial Visual', 'Key Message Hierarchy', 'Social Feed'],
  },
  {
    index: 5,
    room: 'design',
    title: 'Kitchen to Entrepreneur',
    shortLabel: 'HIGAST × HI-BIZ COMPETITION',
    role: 'Event Publication Designer',
    client: 'PIB College HiGast × HI-BIZ',
    year: 'May 2026',
    discipline: 'Campaign Poster',
    imageUrl: '/assets/drive/works/06_kitchen_entrepreneur.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1Go-GPkQsdf1cpsf2-FZo9LPDilEWrSYS/view',
    relatedLinks: [
      {
        label: 'Official Competition Guidebook (PDF)',
        url: 'https://drive.google.com/file/d/1V0XLmw8WirR6nBhRj1-BTgu2n12kMEua/view',
        kind: 'PDF',
      },
      {
        label: 'Food Plating Photography Poster',
        url: 'https://drive.google.com/file/d/1c-9tU1SzbSAWv3d6A08cqHGVovCOnbX_/view',
        kind: 'Poster',
      },
    ],
    description:
      'National competition poster suite for "From Kitchen to Entrepreneur" (BMC & Food Plating Photography) combining halftone editorial textures, structured scoring panels, and QR registration.',
    context:
      'Part of a cross-department campaign between HiGast Culinary Arts and HI-BIZ at PIB College, accompanied by matching Food Plating posters and a multi-page official guidebook.',
    deliverables: ['BMC Poster', 'Guidebook Cover', 'Scoring Layout'],
    tools: ['Adobe Creative Suite', 'Canva', 'Print Design'],
    scopes: ['Information Design', 'Event Branding', 'Multi-Asset Kit'],
  },
  {
    index: 6,
    room: 'design',
    title: 'EUPHORIA Guide Book',
    shortLabel: 'METHO CUP 2023 PUBLICATION',
    role: 'Product & Logo Design Publication',
    client: 'SMAK Methodist Jakarta',
    year: 'Nov 2023',
    discipline: 'Editorial Booklet',
    imageUrl: '/assets/drive/works/07_euphoria_guidebook.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1PKAtw6rUcOE-GfTI1VzMTZTCDTTZczMd/view',
    description:
      'Illustrated cover spread and publication design for EUPHORIA — SMAK Methodist Cup 2023 Guide Book, featuring custom display lettering and a dreamy twilight forest palette.',
    context:
      'Created alongside the official event logo, merchandise, and souvenirs to unify the entire 3–11 November 2023 school festival aesthetic.',
    deliverables: ['Guide Book Cover', 'Event Logo', 'Merch Branding'],
    tools: ['Digital Illustration', 'Adobe Creative Suite', 'Editorial Layout'],
    scopes: ['Print Publication', 'Custom Lettering', 'Visual Identity'],
  },
  {
    index: 7,
    room: 'design',
    title: 'Merajut Rasa PP Bowl',
    shortLabel: 'PACKAGING DESIGN · FSRD',
    role: 'Packaging & Illustration Designer',
    client: 'PT Sumber Plastik Top × FSRD',
    year: '2026',
    discipline: 'Packaging Design',
    imageUrl: '/assets/drive/works/08_merajut_rasa_bowl.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1NSlsx5PJ6Id39uo1ydJ-wQs-kPkc4UEE/view',
    description:
      'Printable PP Bowl packaging concept titled "Merajut Rasa dari Sabang sampai Merauke" celebrating Indonesian culinary heritage from Sumatra to Papua in a 5000×700px wraparound layout.',
    context:
      'Official competition submission sheet prepared with full front, back, left, and right 3D cup mockups plus standardized warm Indonesian spice color palette swatches.',
    deliverables: ['Wraparound Artwork', '3D Bowl Mockups', 'Color Spec Sheet'],
    tools: ['Illustration', 'Packaging Layout', 'Mockup Presentation'],
    scopes: ['Cultural Concept', 'Print Production', 'Competition Sheet'],
  },
  {
    index: 8,
    room: 'design',
    title: 'Bizception Cert Design',
    shortLabel: 'CERTIFICATE & MASCOT BRANDING',
    role: 'Media Creative Coordinator & Designer',
    client: 'HIMA HI-BIZ, PIB College',
    year: 'Des 2026',
    discipline: 'Certificate Branding',
    imageUrl: '/assets/drive/works/09_bizception_cert_design.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1PpG52Dsag1qHBWKmf-NdQP6G1rzJGYDW/view',
    relatedLinks: [
      {
        label: 'Full Bizception Assets Folder',
        url: 'https://drive.google.com/drive/folders/1QCrlMsIL1HSH4dUMgAoZ2x1RjZ_ZDME4',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Official Bizception 2026 Certificate of Achievement layout designed by Clarice Dorien for the Business Case Competition Innoventure 2026 organized by HI-BIZ Politeknik Internasional Bali.',
    context:
      'Custom event credential design uniting Jatiluwih, PIB College, and HI-BIZ brand marks with the Bizi mascot character and neon ribbon typography.',
    deliverables: ['Certificate Layout', 'Mascot Integration', 'Print Master'],
    tools: ['Adobe Creative Suite', 'Canva', 'Brand System'],
    scopes: ['Visual Design', 'PIB College Bali', 'HI-BIZ'],
  },
  {
    index: 9,
    room: 'design',
    title: 'Bizeption Guidebook',
    shortLabel: 'OFFICIAL CASE COMPETITION BOOK',
    role: 'Publication & Editorial Lead',
    client: 'PIB College × HI-BIZ × Jatiluwih',
    year: '2026',
    discipline: 'Editorial Design',
    imageUrl: '/assets/drive/works/10_bizception_guidebook.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1Sk1q_H0Vl5wNiEqdmTG--2mw4SCZBKHk/view',
    relatedLinks: [
      {
        label: 'Full Bizception Assets Folder',
        url: 'https://drive.google.com/drive/folders/1QCrlMsIL1HSH4dUMgAoZ2x1RjZ_ZDME4',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Official Guidebook designed for Bizeption Case Competition 2026 (National SMA/SMK/MA level) under Program Studi Business Technology & AI Innovation, PIB College × HI-BIZ.',
    context:
      'Multi-page competition handbook covering visual identity, event timeline, competition rules, and judging rubrics.',
    deliverables: ['Official Guidebook', 'Editorial System', 'PDF Publication'],
    tools: ['Editorial Layout', 'Canva', 'Adobe Creative Suite'],
    scopes: ['Publication Design', 'National Competition', '2026'],
  },
  {
    index: 10,
    room: 'design',
    title: 'KMDGI 16 Illustration',
    shortLabel: 'NATIONAL ILLUSTRATION ENTRY',
    role: 'Illustrator & Character Artist',
    client: 'KMDGI 16 · DKV UPI',
    year: 'Nov 2026',
    discipline: 'Digital Illustration',
    imageUrl: '/assets/drive/works/11_kmdgi_16_illustration.jpg',
    driveUrl:
      'https://drive.google.com/file/d/17wH_YH4cqxJb0dzTR3aJepCKSG2DdA1X/view',
    description:
      'Official competition artwork submitted to KMDGI 16 (Kriyasana Mahasiswa Desain Grafis Indonesia) hosted by DKV UPI, portraying connected digital youth creativity.',
    context:
      'Playful cel-shaded character piece combining remote collaboration UI windows, data cards, and cosmic color energy.',
    deliverables: ['Competition Artwork', 'Character Sheet', 'High-Res Print'],
    tools: ['Digital Illustration', 'Adobe Creative Suite'],
    scopes: ['KMDGI 16 Entry', 'Visual Storytelling', 'Character Art'],
  },
  {
    index: 11,
    room: 'design',
    title: 'ASEAN In Our Hands',
    shortLabel: 'CULTURAL & FUTURE ILLUSTRATION',
    role: 'Lead Illustrator & Lettering Artist',
    client: 'PIB College Digital & Creative Arts',
    year: 'Nov 2026',
    discipline: 'Editorial Illustration',
    imageUrl: '/assets/drive/works/12_asean_in_our_hands.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1UexcrEDNPNzZtUGHUSpgN_9xzxN7vfP4/view',
    description:
      'Painted editorial illustration titled "ASEAN in Our Hands: The Future We Inherit" blending luminous sustainability motifs, clean energy turbines, and Indonesian ribbon framing.',
    context:
      'Signed by Clarice Dorien under PIB College School of Tourism, Digital & Creative Arts with custom gold hand-lettered display masthead.',
    deliverables: ['Painted Key Visual', 'Custom Display Type', 'Exhibition Art'],
    tools: ['Digital Painting', 'Typography', 'LightingFX'],
    scopes: ['Regional Theme', 'Illustration', 'PIB College'],
  },
  {
    index: 12,
    room: 'design',
    title: 'Tari Nandak Ajer · Tatra',
    shortLabel: 'CULTURAL EVENT POSTER',
    role: 'Event & Poster Designer',
    client: 'Tatra SMAN 105 × ACHTDC 2026',
    year: 'May 2026',
    discipline: 'Event Poster',
    imageUrl: '/assets/drive/works/13_tatra_nandak_ajer.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1G7H8fv-cbw79hvBvMma8nyIRXDkcfWm6/view',
    description:
      'High-detail promotional event poster supporting Tatra SMAN 105 traditional dance competition ("Memeluk Perbedaan, Membangun Persatuan") with warm golden temple atmospheric compositing.',
    context:
      'Pairs expressive dancer photo manipulation with gold filigree schedule badges (date, time, venue, HTM ticket callout).',
    deliverables: ['Event Poster', 'Compositing', 'Schedule Layout'],
    tools: ['Adobe Photoshop', 'Compositing', 'Canva'],
    scopes: ['Cultural Event', 'Poster Design', 'Visual Hierarchy'],
  },
  {
    index: 13,
    room: 'design',
    title: 'Hari Kartini 2026',
    shortLabel: 'EDITORIAL COMMEMORATION POSTER',
    role: 'Graphic Designer',
    client: 'Editorial Commemoration',
    year: 'Apr 2026',
    discipline: 'Editorial Poster',
    imageUrl: '/assets/drive/works/14_hari_kartini_2026.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1qvRjP71wlK6zGFGx2ox_h0FlUgrM1Mle/view',
    description:
      'Double-exposure tribute poster for Hari Kartini (21 April 2026), blending warm archival sepia tones, riverside heritage imagery, and flowing script lettering.',
    context:
      'Features Kartini’s iconic quote set beneath warm sunlit tones designed for social sharing and institutional commemoration.',
    deliverables: ['Double-Exposure Poster', 'Quote Typography', 'Social Visual'],
    tools: ['Adobe Photoshop', 'Photo Blending', 'Typography'],
    scopes: ['Editorial Tribute', 'Photo Manipulation', 'Visual Direction'],
  },
  {
    index: 14,
    room: 'design',
    title: 'Growbalization Mascot',
    shortLabel: 'CHARACTER & STICKER ILLUSTRATION',
    role: 'Mascot Illustrator',
    client: 'Growbalization 2026',
    year: '2026',
    discipline: 'Character Art',
    imageUrl: '/assets/drive/works/15_growbalization_mascot.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1PU1P3i2n0_-t42v7m-O52u_e6V2JmdoA/view',
    relatedLinks: [
      {
        label: 'Full Mascot Growbalization Folder',
        url: 'https://drive.google.com/drive/folders/1Fn7VfjlBaFusClGsf1UAymuy-y1j1YLb',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Soft textured pastel cloud mascot illustration designed for Growbalization 2026 with expressive star crest and multi-pose character iterations.',
    context:
      'Crafted as a warm, approachable IP identity across 13 development sketches, digital illustrations, and social assets.',
    deliverables: ['Character Mascot', 'Texture Brushes', 'Pose Variations'],
    tools: ['Procreate / Digital Paint', 'Illustration'],
    scopes: ['Mascot Design', 'Brand Character', '2026'],
  },
  {
    index: 15,
    room: 'design',
    title: 'Tanjung Datuk Story',
    shortLabel: 'ENVIRONMENTAL EDITORIAL POSTER',
    role: 'Editorial & Campaign Designer',
    client: 'Coastal Preservation Study',
    year: '2026',
    discipline: 'Environmental Poster',
    imageUrl: '/assets/drive/works/16_tanjung_datuk_poster.jpg',
    driveUrl:
      'https://drive.google.com/file/d/13maGDovDelKesQ3pVFyVA5iFLLr5pXXG/view',
    description:
      'Vertical 9:16 editorial conservation poster for Perairan Tanjung Datuk ("Let’s save our island"), pairing bold condensed headline framing with coastal photography.',
    context:
      'Designed with high-legibility condensed sans-serif layering and atmospheric vignette grading for digital awareness storytelling.',
    deliverables: ['9:16 Awareness Poster', 'Typography Lockup', 'Color Grade'],
    tools: ['Canva', 'Adobe Photoshop', 'Layout'],
    scopes: ['Campaign Visual', 'Story Format', 'Typography'],
  },
];

/* ---------------- ROOM 02: PORTFOLIO WEB & UI/UX FIGMA ---------------- */
export const UIUX_WORKS: readonly PortfolioWork[] = [
  {
    index: 0,
    room: 'uiux',
    title: 'CrewReady · AI Hospitality Web',
    shortLabel: 'JUARA 3 NASIONAL · CREWREADY-INKY.VERCEL.APP',
    role: 'Web & UI/UX Builder · 3rd Place Winner',
    client: 'PT. IndoApps Solusindo · PIB College',
    year: '2026',
    discipline: 'Live Web & AI Roleplay',
    imageUrl: '/assets/web/crewready_hero.jpg',
    driveUrl: 'https://crewready-inky.vercel.app/',
    actionLabel: 'OPEN LIVE WEBSITE',
    boardSpec: {
      variant: 'crewready-live',
      accent: '#004850',
      bgTint: '#E9F4F4',
      frameTag: 'LIVE WEB · JUARA 3 NASIONAL (INDOAPPS 2026)',
      metrics: ['AI Voice Roleplay', 'Bali → Cruise Map', 'Job Readiness Passport'],
      columns: ['Voice Guest Simulator', 'Mood Meter & Hints', 'Passport & AI Insight'],
    },
    relatedLinks: [
      {
        label: 'Visit Live App (crewready-inky.vercel.app)',
        url: 'https://crewready-inky.vercel.app/',
        kind: 'Live Web',
      },
      {
        label: 'Try Interactive Demo Mode',
        url: 'https://crewready-inky.vercel.app/?demo=1',
        kind: 'Demo',
      },
      {
        label: 'Bukti Juara 3 — Top 3 IndoApps 2026',
        url: '/assets/aistudio/ss_bukti_menang_e7865ed1.png',
        kind: 'Proof Image',
      },
    ],
    description:
      'Live deployed AI-integrated hospitality career readiness web platform ("Practice before you serve"), awarded 3rd Place (Juara 3) in the National Business Plan Competition 2026 hosted by PT. IndoApps Solusindo.',
    context:
      'Enables hospitality students across Bali to practice spoken English & guest-handling roleplay with AI hotel guests and cruise ship recruiters—complete with interactive Bali career map, visual-novel dialogue HUD, live mood meter, whisper coaching hints, and Job Readiness Passport.',
    deliverables: ['Live Web App', 'Visual Novel HUD UI', 'AI Roleplay UX'],
    tools: ['Website Design & Building', 'UI/UX Design', 'AI Voice Flow'],
    scopes: ['Juara 3 Nasional 2026', 'PT. IndoApps Solusindo', 'PIB College'],
  },
  {
    index: 1,
    room: 'uiux',
    title: 'CrewReady · Juara 3 Top 3',
    shortLabel: 'PT. INDOAPPS SOLUSINDO · NATIONAL BPC 2026',
    role: 'Competition Winner (Rank #3)',
    client: 'National Business Plan Competition 2026',
    year: '2026',
    discipline: 'Competition Result',
    imageUrl: '/assets/aistudio/ss_bukti_menang_e7865ed1.png',
    driveUrl: 'https://crewready-inky.vercel.app/',
    actionLabel: 'OPEN CREWREADY WEB',
    relatedLinks: [
      {
        label: 'Open CrewReady Website',
        url: 'https://crewready-inky.vercel.app/',
        kind: 'Live Web',
      },
      {
        label: 'Open CrewReady Demo Mode',
        url: 'https://crewready-inky.vercel.app/?demo=1',
        kind: 'Demo',
      },
    ],
    description:
      'Official Top 3 winner announcement from @indoapps_id (PT. IndoApps Solusindo) awarding CrewReady — Politeknik Internasional Bali 3rd Place in the National Business Plan Competition 2026.',
    context:
      'Presented as an integrated AI hospitality readiness platform combining interactive web product execution with national-level business plan pitching.',
    deliverables: ['Top 3 Podium Proof', 'Live Web Prototype', 'Pitch Deck'],
    tools: ['Product Strategy', 'Web UI/UX', 'Pitch Design'],
    scopes: ['Juara 3 Nasional', 'IndoApps Solusindo', 'PIB College Bali'],
  },
  {
    index: 2,
    room: 'uiux',
    title: '3D Spatial Web Portfolio',
    shortLabel: 'WEB DESIGN & BUILDING · THREE.JS + REACT',
    role: 'Web Designer & UI Developer',
    client: 'Clarice Dorien Personal Studio',
    year: '2026',
    discipline: 'Web Architecture',
    imageUrl: '/assets/drive/works/01_vocreation_sinergi.jpg',
    driveUrl: DRIVE_FOLDER_URL,
    boardSpec: {
      variant: 'figma-web',
      accent: '#3A3550',
      bgTint: '#EDEAF6',
      frameTag: 'WEB BUILD · 1440×900 INTERACTIVE',
      metrics: ['5 Curved Rooms', 'WebGL Spatial Nav', 'SEO & Mobile Ready'],
      columns: ['3D Passage UI', 'Case Study Drawer', 'Responsive Breakpoints'],
    },
    description:
      'Bespoke multi-room interactive web experience built around a 3D curved WebGL gallery corridor, combining editorial serif typography, case-study flyers, CV PDF rendering, and SEO-friendly structure.',
    context:
      'Translated Clarice’s Website Design & Building and UI/UX skillset into a tactile digital exhibition separating Design, Web & UI/UX, Social Media, Video, and Certificates.',
    deliverables: ['UI System Design', 'Responsive Web App', 'Motion Transitions'],
    tools: ['Figma', 'Website Design & Building', 'SEO'],
    scopes: ['Spatial UX', 'Design System', 'Interactive Web'],
  },
  {
    index: 3,
    room: 'uiux',
    title: 'Bizception Event Web Hub',
    shortLabel: 'FIGMA · REGISTRATION & LIVE STREAM UI',
    role: 'Digital Experience & Media PIC',
    client: 'Bizception 2026 · PIB College',
    year: '2026',
    discipline: 'Event Web & Overlay UI',
    imageUrl: '/assets/drive/works/02_bizception_invite.jpg',
    driveUrl:
      'https://drive.google.com/drive/folders/1QCrlMsIL1HSH4dUMgAoZ2x1RjZ_ZDME4',
    boardSpec: {
      variant: 'figma-web',
      accent: '#2563EB',
      bgTint: '#ECF2FC',
      frameTag: 'FIGMA · EVENT HUB & 4K OVERLAYS',
      metrics: ['QR Registration UX', '1080p/4K Live Borders', 'Mobile Guidebook'],
      columns: ['Event Landing UI', 'Photobooth Frame UX', 'Stream Broadcast UI'],
    },
    relatedLinks: [
      {
        label: 'Live Stream Overlay Frames',
        url: 'https://drive.google.com/drive/folders/1iWqZEeHLjzSTXTC0w-o8jPE6TNX_5MRs',
        kind: 'Drive Folder',
      },
      {
        label: 'Official Competition Guidebook',
        url: 'https://drive.google.com/file/d/1Sk1q_H0Vl5wNiEqdmTG--2mw4SCZBKHk/view',
        kind: 'PDF',
      },
    ],
    description:
      'Digital attendee touchpoint system for Bizception 2026 spanning QR-linked participant registration, interactive digital guidebook navigation, and 4K/1080p broadcast screen UI overlays.',
    context:
      'Engineered to give high-school competitors across Indonesia rapid access to timelines, submission links, and live stream stage graphics.',
    deliverables: ['Web Information Flow', '4K Broadcast UI', 'Interactive Guidebook'],
    tools: ['Figma', 'Canva', 'UI Overlay Systems'],
    scopes: ['National Competition', 'Event Tech UX', 'PIB College'],
  },
  {
    index: 4,
    room: 'uiux',
    title: 'Lilit Artwear Mobile UI',
    shortLabel: 'FIGMA · MOBILE E-COMMERCE & LINK HUB',
    role: 'UI/UX & Social Experience Designer',
    client: 'Lilit Artwear · SISI Bali Agency',
    year: '2026',
    discipline: 'Mobile UI / UX',
    imageUrl: '/assets/drive/social/01_lilit_artwear_grid.jpg',
    driveUrl: 'https://drive.google.com/file/d/1VoCjR_4etbTP9L6FKlOfGR7z_QU57r0c/view',
    boardSpec: {
      variant: 'figma-mobile',
      accent: '#4F46E5',
      bgTint: '#F2EFFB',
      frameTag: 'FIGMA · 390×844 MOBILE FLOW',
      metrics: ['3-Tap Checkout', 'Linktree Funnel', 'Catalog & Pricelist UI'],
      columns: ['Catalog Highlights', 'Link Hub Flow', 'DM Conversion'],
    },
    relatedLinks: [
      {
        label: 'Lilit Artwear Brand Brief & Strategy',
        url: 'https://drive.google.com/file/d/1VoCjR_4etbTP9L6FKlOfGR7z_QU57r0c/view',
        kind: 'Document',
      },
      {
        label: 'SISI Bali Agency Content Folder',
        url: 'https://drive.google.com/drive/folders/1xN01z43VgUfEcQUapTGcOXRCkgcHLquy',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Mobile-first shopping and Linktree discovery flow designed for Lilit Artwear under SISI Bali Agency—connecting Instagram Highlights (Catalog & Pricelist) to streamlined inquiry & product detail views.',
    context:
      'Applies Figma responsive auto-layout and mobile UX hierarchy to turn IG profile visits (3.1K views in 30 days) into frictionless catalog browsing.',
    deliverables: ['Mobile Wireframes', 'Figma Components', 'Linktree IA Flow'],
    tools: ['Figma', 'Auto Layout', 'Mobile Prototyping'],
    scopes: ['Fashion E-Commerce', 'User Journey', 'Conversion UI'],
  },
];

/* ---------------- ROOM 03: PORTFOLIO SOCIAL MEDIA ---------------- */
export const SOCIAL_WORKS: readonly PortfolioWork[] = [
  {
    index: 0,
    room: 'social',
    title: 'Lilit Artwear · IG Grid',
    shortLabel: 'SISI BALI AGENCY · 3.1K VIEWS / 30D',
    role: 'Social Media Strategist & Content Creator',
    client: 'Lilit Artwear (SISI Bali Agency)',
    year: '2026',
    discipline: 'Instagram Growth',
    imageUrl: '/assets/drive/social/01_lilit_artwear_grid.jpg',
    driveUrl:
      'https://drive.google.com/drive/folders/1xN01z43VgUfEcQUapTGcOXRCkgcHLquy',
    relatedLinks: [
      {
        label: 'Lilit Artwear Account Plan Doc',
        url: 'https://drive.google.com/file/d/1VoCjR_4etbTP9L6FKlOfGR7z_QU57r0c/view',
        kind: 'Drive File',
      },
      {
        label: 'Template Calendar & Content Planner (@Clarice)',
        url: 'https://docs.google.com/spreadsheets/d/1EkXw5S0b-cAqKe-8bo9tIA1YTL3noimFxi3ujs2m6tA/edit?usp=sharing',
        kind: 'Google Sheets',
      },
      {
        label: 'SISI Bali Agency Drive Folder',
        url: 'https://drive.google.com/drive/folders/1xN01z43VgUfEcQUapTGcOXRCkgcHLquy',
        kind: 'Drive Folder',
      },
    ],
    description:
      'End-to-end Instagram launch & editorial visual direction for Bali scarf & artwear label Lilit Artwear (@lilit.artwear_) under SISI Bali Agency—generating 3.1K organic views in its first 30 days.',
    context:
      'Managed brand tone, flat-lay product photography aesthetic, Catalog & Pricelist Highlight architecture, Linktree bio conversion, and Reels scheduling.',
    deliverables: ['IG Grid Direction', '30-Day Launch Plan', 'Reels & Carousels'],
    tools: ['Instagram Insights', 'CapCut', 'Canva & Figma'],
    scopes: ['SISI Bali Agency', 'Fashion Brand', '3.1K Views'],
  },
  {
    index: 1,
    room: 'social',
    title: 'Lilit Artwear · Bio & Highlights',
    shortLabel: 'PROFILE SYSTEM · CATALOG & PRICELIST',
    role: 'Social Media Architect',
    client: 'Lilit Artwear · Bali',
    year: '2026',
    discipline: 'Account Architecture',
    imageUrl: '/assets/drive/social/02_lilit_artwear_profile.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1VoCjR_4etbTP9L6FKlOfGR7z_QU57r0c/view',
    relatedLinks: [
      {
        label: 'New Acc LILIT ARTWEAR Document',
        url: 'https://drive.google.com/file/d/1VoCjR_4etbTP9L6FKlOfGR7z_QU57r0c/view',
        kind: 'Drive File',
      },
      {
        label: 'SISI Bali Agency Drive Folder',
        url: 'https://drive.google.com/drive/folders/1xN01z43VgUfEcQUapTGcOXRCkgcHLquy',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Live Instagram profile optimization for @lilit.artwear_ featuring curated Catalog & Pricelist story highlights, clean luxury silk-scarf carousel covers, and direct collaboration routing.',
    context:
      'Documented brand setup, bio copywriting ("Partnering with SISI BALI · Based in Bali"), and customer journey milestones.',
    deliverables: ['Profile Revamp', 'Highlight Covers', 'Bio Copywriting'],
    tools: ['Instagram Business', 'Canva', 'Brand Positioning'],
    scopes: ['Bali Clothing Brand', 'Organic Funnel', 'Highlight UI'],
  },
  {
    index: 2,
    room: 'social',
    title: '@karirdosencom · CP 2026',
    shortLabel: 'FREELANCE CONTENT PLANNER · GOOGLE SHEETS',
    role: 'Social Media Specialist (Freelance)',
    client: '@karirdosencom',
    year: '2026',
    discipline: 'Content Plan & Copy',
    imageUrl: '/assets/drive/social/01_lilit_artwear_grid.jpg',
    driveUrl:
      'https://docs.google.com/spreadsheets/d/1k4y5NhHbrJLXmuGWmuk5H2uWgRJdnqgrEQUIcqoYuB4/edit?usp=sharing',
    actionLabel: 'OPEN CONTENT PLAN',
    boardSpec: {
      variant: 'sheet-calendar',
      accent: '#B45309',
      bgTint: '#FEF6EA',
      frameTag: 'GOOGLE SHEETS · CP 2026 @KARIRDOSENCOM',
      metrics: ['Daily Content Pillars', 'Hook & Script Copy', 'Publish Status Tracker'],
      columns: ['DATE / PILLAR', 'HOOK & FORMAT', 'CAPTION & CTA'],
    },
    relatedLinks: [
      {
        label: 'Open CP 2026 — @KARIRDOSENCOM (Sheet)',
        url: 'https://docs.google.com/spreadsheets/d/1k4y5NhHbrJLXmuGWmuk5H2uWgRJdnqgrEQUIcqoYuB4/edit?usp=sharing',
        kind: 'Google Sheets',
      },
      {
        label: '@KARIRDOSENCOM Drive Folder',
        url: 'https://drive.google.com/drive/folders/1NytYd-OoOe6z41fe4TC1n_nF0Z9XUHqA',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Full 2026 monthly Content Plan (CP) and daily social media production system for @karirdosencom—managing educational lecturer career reels, carousel copywriting, scripts, and visual templates.',
    context:
      'As Freelance Social Media Specialist (per CV), handled end-to-end daily posts from shooting and CapCut editing to educational caption hooks tailored for Indonesian academics.',
    deliverables: ['2026 Content Plan', 'Daily Reels & Carousels', 'Academic Copywriting'],
    tools: ['Google Sheets', 'CapCut', 'Canva & Adobe'],
    scopes: ['@karirdosencom', 'Freelance 2026', 'End-to-End Posts'],
  },
  {
    index: 3,
    room: 'social',
    title: '@morrisdogfood · CP 2026',
    shortLabel: 'PET BRAND CONTENT PLANNER · SHEETS',
    role: 'Social Media Specialist (Freelance)',
    client: '@morrisdogfood',
    year: '2026',
    discipline: 'Pet Brand Social',
    imageUrl: '/assets/drive/social/02_lilit_artwear_profile.jpg',
    driveUrl:
      'https://docs.google.com/spreadsheets/d/1SMAdI6oH1F9bFtv0zjnubfeBJ3LdSZiXI8RdTAuh4gc/edit?usp=sharing',
    actionLabel: 'OPEN CONTENT PLAN',
    boardSpec: {
      variant: 'sheet-calendar',
      accent: '#C2410C',
      bgTint: '#FDF1EB',
      frameTag: 'GOOGLE SHEETS · CP 2026 @MORRISDOGFOOD',
      metrics: ['Dog Nutrition Pillars', 'Reels & Story Flows', 'Brand Consistency'],
      columns: ['CAMPAIGN WEEK', 'SHOOT / EDIT SPEC', 'PET OWNER HOOK'],
    },
    relatedLinks: [
      {
        label: 'Open CP 2026 — @MORRISDOGFOOD (Sheet)',
        url: 'https://docs.google.com/spreadsheets/d/1SMAdI6oH1F9bFtv0zjnubfeBJ3LdSZiXI8RdTAuh4gc/edit?usp=sharing',
        kind: 'Google Sheets',
      },
      {
        label: '@MORRISDOGFOOD Drive Folder',
        url: 'https://drive.google.com/drive/folders/19_SDu6382O0ZFV6MZIjq1I3YvnA61js-',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Structured 2026 Social Media Content Plan and visual identity pipeline for @morrisdogfood—combining engaging pet-care storytelling, short-form product shoots, and consistent brand layouts.',
    context:
      'Built playful scripts, feeding-guide hooks, and daily video assets to grow trust and engagement among dog owners.',
    deliverables: ['CP 2026 Spreadsheet', 'Shooting & Editing', 'Caption Scripts'],
    tools: ['Google Sheets', 'CapCut', 'Graphic Design'],
    scopes: ['@morrisdogfood', 'Pet Nutrition', 'Daily Production'],
  },
  {
    index: 4,
    room: 'social',
    title: 'Calendar & Planner Template',
    shortLabel: 'CUSTOM AGENCY SYSTEM BY @CLARICE',
    role: 'Social Media System Creator',
    client: 'SISI Bali Agency · @Clarice',
    year: '2026',
    discipline: 'Content Calendar',
    imageUrl: '/assets/drive/social/01_lilit_artwear_grid.jpg',
    driveUrl:
      'https://docs.google.com/spreadsheets/d/1EkXw5S0b-cAqKe-8bo9tIA1YTL3noimFxi3ujs2m6tA/edit?usp=sharing',
    actionLabel: 'OPEN TEMPLATE SHEET',
    boardSpec: {
      variant: 'sheet-calendar',
      accent: '#9D174D',
      bgTint: '#FCEEF4',
      frameTag: 'GOOGLE SHEETS · PLANNER BY @CLARICE',
      metrics: ['Monthly Grid Matrix', 'Pillar & Format Mix', 'KPI & Review Log'],
      columns: ['SCHEDULE TRACK', 'FORMAT & ASSET', 'APPROVAL STATUS'],
    },
    relatedLinks: [
      {
        label: 'Template Calendar & Content Planner (@Clarice)',
        url: 'https://docs.google.com/spreadsheets/d/1EkXw5S0b-cAqKe-8bo9tIA1YTL3noimFxi3ujs2m6tA/edit?usp=sharing',
        kind: 'Google Sheets',
      },
      {
        label: 'Draf Content Plan XYZ Team',
        url: 'https://docs.google.com/spreadsheets/d/1Plh3eakm_2N_KkPe9tXFNTuZLG1dXpk7Zau9RwuYsfA/edit?usp=sharing',
        kind: 'Google Sheets',
      },
    ],
    description:
      'Reusable Master Content Calendar & Workflow Planner created by Clarice for agency clients—organizing monthly posting dates, content pillars, visual references, and copy approvals in one sheet.',
    context:
      'Built to streamline collaboration between photographers, video editors, copywriters, and client stakeholders across SISI Bali Agency campaigns.',
    deliverables: ['Master Sheet Template', 'Workflow SOP', 'Pillar Matrix'],
    tools: ['Google Sheets', 'Content Strategy', 'Agency Ops'],
    scopes: ['Agency Template', 'Editorial Workflow', 'Multi-Client'],
  },
  {
    index: 5,
    room: 'social',
    title: 'XYZ Team Content Draft',
    shortLabel: 'COLLABORATIVE CAMPAIGN PLANNER',
    role: 'Content Strategist & Copywriter',
    client: 'XYZ Team · SISI Bali Agency',
    year: '2026',
    discipline: 'Campaign Planning',
    imageUrl: '/assets/drive/social/02_lilit_artwear_profile.jpg',
    driveUrl:
      'https://docs.google.com/spreadsheets/d/1Plh3eakm_2N_KkPe9tXFNTuZLG1dXpk7Zau9RwuYsfA/edit?usp=sharing',
    actionLabel: 'OPEN CAMPAIGN SHEET',
    boardSpec: {
      variant: 'sheet-calendar',
      accent: '#7C2D12',
      bgTint: '#FBF0EA',
      frameTag: 'GOOGLE SHEETS · DRAF CONTENT PLAN XYZ',
      metrics: ['Team Sprint Planner', 'Content Hooks', 'Production Queue'],
      columns: ['SPRINT TOPIC', 'PIC & TIMELINE', 'DELIVERABLE LINK'],
    },
    relatedLinks: [
      {
        label: 'Open Draf Content Plan XYZ Team',
        url: 'https://docs.google.com/spreadsheets/d/1Plh3eakm_2N_KkPe9tXFNTuZLG1dXpk7Zau9RwuYsfA/edit?usp=sharing',
        kind: 'Google Sheets',
      },
      {
        label: 'SISI Bali Agency Content Folder',
        url: 'https://drive.google.com/drive/folders/1xN01z43VgUfEcQUapTGcOXRCkgcHLquy',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Shared campaign content plan drafted for the XYZ Team—coordinating concept ideation, weekly editorial angles, visual briefs, and cross-team publication deadlines.',
    context:
      'Connects creative direction with measurable posting cadence inside SISI Bali Agency’s multi-brand workflow.',
    deliverables: ['Team Content Draft', 'Brief Matrix', 'Editorial Roadmap'],
    tools: ['Google Sheets', 'Copywriting', 'Team Coordination'],
    scopes: ['Collaborative Plan', 'SISI Bali', 'Content Ops'],
  },
];

/* ---------------- ROOM 04: PORTFOLIO VIDEO ---------------- */
export const VIDEO_WORKS: readonly PortfolioWork[] = [
  {
    index: 0,
    room: 'video',
    title: 'The Call of Arunika',
    shortLabel: '3D AI ANIMATED SHORT FILM',
    role: 'AI Film Director & Editor',
    client: 'Beyond the Horizon · AI Portfolio',
    year: '2026',
    discipline: 'AI Short Film',
    imageUrl: '/assets/drive/videos/01_arunika.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1zcVJgtUV-MS0Fbo9vkRTyJ1WodraaYYx/view',
    actionLabel: 'WATCH VIDEO IN DRIVE',
    relatedLinks: [
      {
        label: 'Portofolio Video AI Folder',
        url: 'https://drive.google.com/drive/folders/1Ct_kfi4QfcHt75dNPEu8geO-yeJcvUZE',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Stylized 3D AI animated short film titled "Beyond the Horizon: The Call of Arunika", weaving generative cinema framing, expressive lighting, sound design, and narrative pacing.',
    context:
      'Part of Clarice’s dedicated AI Video Portfolio showcasing generative storytelling pipelines paired with CapCut editorial finishing.',
    deliverables: ['AI Short Film', 'Sound & Pacing', 'Color Grading'],
    tools: ['AI Video Tools', 'CapCut', 'Storyboarding'],
    scopes: ['AI Filmmaking', '3D Stylization', 'Narrative Edit'],
  },
  {
    index: 1,
    room: 'video',
    title: 'Film AI: Cincin Elora',
    shortLabel: 'VERTICAL AI NARRATIVE FILM · BALI',
    role: 'AI Director, Writer & Editor',
    client: 'Original AI Narrative Film',
    year: '2026',
    discipline: 'AI Narrative Reel',
    imageUrl: '/assets/drive/videos/02_cincin_elora.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1p0xcXHGrm6nV8wRIEyKyfxV8zrDHxggZ/view',
    actionLabel: 'WATCH VIDEO IN DRIVE',
    relatedLinks: [
      {
        label: 'Portofolio Video AI Folder',
        url: 'https://drive.google.com/drive/folders/1Ct_kfi4QfcHt75dNPEu8geO-yeJcvUZE',
        kind: 'Drive Folder',
      },
    ],
    description:
      'Vertical 9:16 AI narrative film "Cincin Elora" set in a lush tropical garden courtyard—featuring consistent character continuity, emotive dialogue pacing, and jewelry prop storytelling.',
    context:
      'Crafted specifically for mobile-first Reels viewing with seamless scene cuts, ambient atmosphere, and subtitle legibility.',
    deliverables: ['Vertical AI Film', 'Character Continuity', 'Reel Edit'],
    tools: ['AI Cinema Pipeline', 'CapCut', 'Prompt Direction'],
    scopes: ['Vertical Cinema', 'Bali Aesthetic', 'Storytelling'],
  },
  {
    index: 2,
    room: 'video',
    title: 'BPC: Kakak x Adek',
    shortLabel: 'AI SHORT DRAMA · STORYTELLING',
    role: 'Director & Video Editor',
    client: 'BPC Video Campaign',
    year: '2026',
    discipline: 'AI Drama Reel',
    imageUrl: '/assets/drive/videos/03_bpc_kakak_adek.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1XMn9w1L8YrPFgkJE00gVHTKBr8xDfUeV/view',
    actionLabel: 'WATCH VIDEO IN DRIVE',
    description:
      'Character-driven AI short drama "Kakak x Adek" built around sibling dialogue, comedic timing, and expressive facial framing.',
    context:
      'Demonstrates conversational AI video direction, reaction cuts, and audio-visual lip/tempo synchronization.',
    deliverables: ['Short Drama Video', 'Dialogue Edit', 'Pacing Cut'],
    tools: ['AI Video Generation', 'CapCut', 'Audio Sync'],
    scopes: ['Character Acting', 'Scriptwriting', 'Short Form'],
  },
  {
    index: 3,
    room: 'video',
    title: 'Siloam Hospital Visual',
    shortLabel: 'HEALTHCARE COMMERCIAL · AI VIDEO',
    role: 'Commercial Video Creator',
    client: 'Siloam (Campaign Study)',
    year: '2026',
    discipline: 'Brand Commercial',
    imageUrl: '/assets/drive/videos/04_siloam.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1QWhvHdhBlBPCrUFOcaMGk7e24CLQTLLv/view',
    actionLabel: 'WATCH VIDEO IN DRIVE',
    description:
      'Bright, reassuring healthcare commercial video for Siloam Hospital highlighting attentive modern medical service and clean clinical spaces.',
    context:
      'Blends warm natural lighting aesthetics with crisp brand-safe commercial composition and clear visual reassurance.',
    deliverables: ['Brand Commercial', 'Shot Sequencing', 'Color Balance'],
    tools: ['AI Commercial Studio', 'CapCut', 'Brand Direction'],
    scopes: ['Healthcare Ads', 'Commercial Spec', 'Visual Trust'],
  },
  {
    index: 4,
    room: 'video',
    title: 'Reuse Booth Loop v3',
    shortLabel: 'MOTION UI LOOP · SUSTAINABILITY',
    role: 'Motion & Loop Designer',
    client: 'Interactive Booth Visual',
    year: '2026',
    discipline: 'Motion UI Loop',
    imageUrl: '/assets/drive/videos/05_reuse_booth_loop.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1GUkV3KrU7elocis6QizJCUQtyE5iRCVr/view',
    actionLabel: 'WATCH VIDEO IN DRIVE',
    description:
      'Seamless ambient display loop ("smarter se...") built for an eco-tech installation booth, combining glowing emerald search UI typography with atmospheric particles.',
    context:
      'Engineered to play cleanly on repeat across exhibition screens while reinforcing smart, sustainable brand messaging.',
    deliverables: ['Seamless MP4 Loop', 'Search UI Motion', 'Exhibition Visual'],
    tools: ['Motion Graphics', 'After Effects / CapCut'],
    scopes: ['Booth Display', 'UI Animation', 'Looping Visual'],
  },
  {
    index: 5,
    room: 'video',
    title: 'The Rally AI Film',
    shortLabel: 'CAPCUT AI · SPORTS REEL',
    role: 'Video Editor & AI Producer',
    client: 'Padel Sports AI Study',
    year: '2026',
    discipline: 'Sports Motion Reel',
    imageUrl: '/assets/drive/videos/06_the_rally_ai.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1qFFShwF78artGDg3MVeu12YrWfj1M3CD/view',
    actionLabel: 'WATCH VIDEO IN DRIVE',
    description:
      'Fast-paced AI sports short set inside an indoor blue padel arena—combining dynamic camera movement, dialogue captions, and rhythmic action cutting in CapCut.',
    context:
      'Highlights spatial depth generation and energetic athletic pacing for modern lifestyle & sports social feeds.',
    deliverables: ['Sports AI Reel', 'Subtitle Timing', 'SFX Pass'],
    tools: ['CapCut AI', 'Sound Effects', 'Dynamic Cuts'],
    scopes: ['Sports Content', 'Padel Court', 'Social Reel'],
  },
  {
    index: 6,
    room: 'video',
    title: 'Opening Speech Bumper',
    shortLabel: 'AFTER EFFECTS / MOTION GRAPHICS',
    role: 'Motion Graphic Designer',
    client: 'Event Stage Production',
    year: '2026',
    discipline: 'Stage Bumper',
    imageUrl: '/assets/drive/videos/07_bumper_opening.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1v5K116tbuHtIcKdoURJvRTKu3pwSrhVO/view',
    actionLabel: 'WATCH VIDEO IN DRIVE',
    relatedLinks: [
      {
        label: 'Portofolio Videos Folder',
        url: 'https://drive.google.com/drive/folders/18WS4XcD-5gCq2N5y0UmEeU-e0qfVUrCT',
        kind: 'Drive Folder',
      },
      {
        label: 'Adobe After Effects Project (.aep)',
        url: 'https://drive.google.com/file/d/1gg0D_oBMPvWKfrmP85C-Dug8ul4gP3x7/view',
        kind: 'After Effects',
      },
    ],
    description:
      'High-energy radial starburst stage bumper animation created to kick off event opening speeches with bold electric-blue kinetic geometry.',
    context:
      'Built for live event LED projection alongside full After Effects (.aep) keyframe choreography and audio hit markers.',
    deliverables: ['Stage LED Bumper', 'Kinetic Vectors', 'Audio Hit Sync'],
    tools: ['Adobe After Effects', 'Illustrator', 'Motion'],
    scopes: ['Live Event Stage', 'Broadcast Bumper', 'Kinetic Graphics'],
  },
  {
    index: 7,
    room: 'video',
    title: 'UAS Motion Reel · Clarice',
    shortLabel: 'ADOBE AFTER EFFECTS PROJECT',
    role: 'Motion & Animation Student',
    client: 'PIB College · Final Exam Motion',
    year: '2026',
    discipline: '2D Motion Graphics',
    imageUrl: '/assets/drive/videos/08_uas_motion_clarice.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1muZw-20ajdG2bTvM-vphodZhpufK0YvS/view',
    actionLabel: 'WATCH VIDEO IN DRIVE',
    relatedLinks: [
      {
        label: 'After Effects Source File (.aep)',
        url: 'https://drive.google.com/file/d/1vc3HupZnrdzJlLrNVWvoY2eXt-jz4BzA/view',
        kind: 'After Effects',
      },
      {
        label: 'All Videos Folder',
        url: 'https://drive.google.com/drive/folders/18WS4XcD-5gCq2N5y0UmEeU-e0qfVUrCT',
        kind: 'Drive Folder',
      },
    ],
    description:
      'University motion-graphics exam piece pairing vibrant violet radial bursts, shape-layer morphs, and smooth speed-graph easing curves.',
    context:
      'Produced natively in Adobe After Effects with clean nested compositions, custom palettes, and rhythmic transitions.',
    deliverables: ['MP4 Motion Reel', 'After Effects .aep', 'Shape Rigging'],
    tools: ['Adobe After Effects', 'Speed Graph Easing', 'Color'],
    scopes: ['Motion Exam', '2D Vector Animation', 'PIB College'],
  },
];

/* ---------------- ROOM 05: CERTIFICATES ---------------- */
export const CERTIFICATES: readonly PortfolioWork[] = [
  {
    index: 0,
    room: 'certificates',
    title: 'Juara 2 · VOCREATION',
    shortLabel: 'BEST VISUAL DESIGN · NATIONAL',
    role: 'Juara 2 — Lomba Desain Poster',
    client: 'PELITA Annual Talent Competition',
    year: '16 Okt 2026',
    discipline: 'National Award',
    imageUrl: '/assets/drive/certs/01_vocreation_juara2.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1DrRPe3DkdV6SmmMG867Rl9rnLR9JGdbm/view',
    description:
      'Official certificate awarding Clarice Dorien 2nd Place (Juara 2) in the Best Visual Design Poster Competition at VOCREATION 2026, PELITA National Annual Talent Competition in Makassar.',
    context:
      'Signed by the Event Chair, Head of Student Affairs PELITA, and General Chair PELITA with QR verification seals on 16 October 2026.',
    deliverables: ['2nd Place Certificate', 'Best Visual Design', 'QR Verified'],
    tools: ['Illustration', 'Poster Composition'],
    scopes: ['Makassar · Oct 2026', 'National Level', 'PELITA'],
  },
  {
    index: 1,
    room: 'certificates',
    title: 'APAC Risk Finalist',
    shortLabel: 'VERIFIED ON CREDLY · ISRM',
    role: 'Finalist Digital Credential',
    client: 'ISRM & AcademyGlobal (AG)',
    year: '21 Apr 2026',
    discipline: 'Credly Badge',
    imageUrl: '/assets/drive/certs/02_isrm_apac_finalist.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1PSeFHogaXxXGZBJw8GDNuCPnQqhxGTwh/view',
    relatedLinks: [
      {
        label: 'Verify Official Badge on Credly',
        url: 'https://www.credly.com/go/RxYv1NYW',
        kind: 'Credly',
      },
    ],
    description:
      'Official Finalist certificate for the ISRM & AcademyGlobal (AG) APAC Strategic Risk Case Competition 2026, publicly verified on Credly (credly.com/go/RxYv1NYW).',
    context:
      'Awarded 21 April 2026 for strategic risk problem-solving across the Asia-Pacific university competition cohort.',
    deliverables: ['Credly Badge', 'Finalist Distinction', 'Risk Case'],
    tools: ['Strategic Thinking', 'Case Deck Design'],
    scopes: ['AcademyGlobal (AG)', 'ISRM', '21 Apr 2026'],
  },
  {
    index: 2,
    room: 'certificates',
    title: 'KMDGI 16 Illustration',
    shortLabel: 'NATIONAL COMPETITION · DKV UPI',
    role: 'Certificate of Appreciation',
    client: 'KMDGI 16 · DKV UPI',
    year: '11 Nov 2026',
    discipline: 'National Cert',
    imageUrl: '/assets/drive/certs/03_kmdgi_16_illustration.jpg',
    driveUrl:
      'https://drive.google.com/file/d/13QxLv3AIfRc4K9UjbF7NzgObxUpeoVg6/view',
    description:
      'Certificate of Appreciation awarded to Clarice Dorien for participating in the National Illustration Competition organized by KMDGI 16 (Kriyasana Mahasiswa Desain Grafis Indonesia).',
    context:
      'Ref No. 5229/UN40.A8/KM.07.03/2026, signed by the Head of Visual Communication Design (DKV) UPI and Dean of FPSD on 11 November 2026.',
    deliverables: ['National Participation', 'Illustration Entry', 'Official No.'],
    tools: ['Digital Illustration', 'Visual Storytelling'],
    scopes: ['KMDGI 16', 'DKV UPI', '11 Nov 2026'],
  },
  {
    index: 3,
    room: 'certificates',
    title: 'First Prize · Ningbo',
    shortLabel: 'INTERNATIONAL PAINTING · CHINA',
    role: 'Certificate of First Prize',
    client: 'Ningbo Library, China',
    year: '2 Apr 2022',
    discipline: 'Intl. First Prize',
    imageUrl: '/assets/drive/certs/04_ningbo_china_first_prize.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1QrGr5WkgfIvHz21yxBPqz5u2VhS-v1yc/view',
    description:
      'Certificate of First Prize in the International Children’s Painting Competition "Get off to a Tiger Start!", officially stamped by Ningbo Library, China and Ningbo Municipal People’s Association for Friendship with Foreign Countries.',
    context:
      'Presented on Saturday, 2 April 2022 honoring international visual storytelling and painting excellence.',
    deliverables: ['First Prize Award', 'Official Red Seals', 'Intl. Recognition'],
    tools: ['Traditional Painting', 'Artistic Composition'],
    scopes: ['Ningbo Library', 'China · Apr 2022', 'First Prize'],
  },
  {
    index: 4,
    room: 'certificates',
    title: 'Archipelagos Panitia',
    shortLabel: 'EVENT COMMITTEE · BALI',
    role: 'Sertifikat Penghargaan Panitia',
    client: 'Archipelagos Entertainment',
    year: '25 Jan 2026',
    discipline: 'Event Cert',
    imageUrl: '/assets/drive/certs/05_archipelagos_panitia.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1_ErGS9Q8eGhROs2BQzNr5JHoxrM6NlAe/view',
    description:
      'Official certificate of appreciation for serving on the Event Committee of Archipelagos Entertainment at Sunken Lippo Mall Kuta, Bali (No. 006/AE/I/2026).',
    context:
      'Recognizes dedication across talent scheduling, model runway flow, and backstage quality control on 25 January 2026.',
    deliverables: ['Committee Cert', 'Talent Coordination', 'QR Verified'],
    tools: ['Event Operations', 'Backstage QC'],
    scopes: ['Lippo Mall Kuta', '25 Jan 2026', 'No. 006/AE/I/2026'],
  },
  {
    index: 5,
    room: 'certificates',
    title: 'EUPHORIA Committee',
    shortLabel: 'PUBLIKASI & MERCHANDISE PASS',
    role: 'Committee — Publikasi & Merch',
    client: 'EUPHORIA · Metho Cup',
    year: '2023',
    discipline: 'Committee Badge',
    imageUrl: '/assets/drive/certs/07_euphoria_committee.jpg',
    driveUrl:
      'https://drive.google.com/file/d/16EY9RX-QA09StUeUG9SXXdh-oEgbGd56/view',
    description:
      'Official Committee ID credential for Clarice Dorien serving in the Publikasi & Merchandise division for EUPHORIA (Metho Cup 2023), Methodist Jakarta.',
    context:
      'Documents on-ground publication leadership covering event logo design, souvenirs, branding materials, and merchandise sales.',
    deliverables: ['Committee Pass', 'QR Verification', 'Merch Publication'],
    tools: ['Publication Ops', 'Logo & Merch Design'],
    scopes: ['Metho Cup 2023', 'Methodist Jakarta', 'Publikasi'],
  },
  {
    index: 6,
    room: 'certificates',
    title: 'Medan Mulia Contest',
    shortLabel: 'POEM READING · PARTICIPATION',
    role: 'Certificate of Participation',
    client: 'Sekolah Medan Mulia / Mianzhong',
    year: 'Jan 2020',
    discipline: 'Public Speaking',
    imageUrl: '/assets/drive/certs/08_medan_mulia_poem.jpg',
    driveUrl:
      'https://drive.google.com/file/d/1T14r-5XoSpqX1jTc0FfimTxiM3wpswnu/view',
    description:
      'Certificate of Participation awarded to Clarice Dorien in the 2nd Medan Mulia JH7–JH9 Poem Reading Contest, stamped by Sekolah Medan Mulia / Mianzhong in January 2020.',
    context:
      'Early foundation in bilingual stage expression, poise, and public speaking that continues to support her anchoring and hosting work.',
    deliverables: ['Stamped Certificate', 'Public Speaking', 'Stage Delivery'],
    tools: ['Public Communication', 'Voice Expression'],
    scopes: ['Sekolah Medan Mulia', 'Jan 2020', 'Mianzhong'],
  },
];

export const WORKS: readonly PortfolioWork[] = DESIGN_WORKS;

export function getRoomItems(room: RoomId): readonly PortfolioWork[] {
  switch (room) {
    case 'design':
      return DESIGN_WORKS;
    case 'uiux':
      return UIUX_WORKS;
    case 'social':
      return SOCIAL_WORKS;
    case 'video':
      return VIDEO_WORKS;
    case 'certificates':
      return CERTIFICATES;
  }
}

export function getAllPortfolioItems(): PortfolioWork[] {
  return [
    ...DESIGN_WORKS,
    ...UIUX_WORKS,
    ...SOCIAL_WORKS,
    ...VIDEO_WORKS,
    ...CERTIFICATES,
  ];
}

export const PRESENTATION_OPTIONS = [
  { id: 'Studio Sheet', label: 'Studio Sheet', ringClass: 'ring-none' },
  { id: 'Gallery Frame', label: 'Gallery Frame', ringClass: 'ring-classic' },
  { id: 'Dark Presentation', label: 'Dark Frame', ringClass: 'ring-canvas' },
] as const;

export const PORTFOLIO_ACCORDIONS = [
  {
    id: 'context',
    title: 'Experience & Context',
  },
  {
    id: 'tools',
    title: 'Tools & Capabilities',
  },
  {
    id: 'credentials',
    title: 'Education & Recognition',
  },
] as const;
