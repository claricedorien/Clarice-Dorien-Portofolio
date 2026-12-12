export const CV_PDF_URL = '/assets/aistudio/CV-Clarice-Dorien_f0162f37.pdf';
export const DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1-FMMCveu0E_kRpzt2zqcsyFWXGtVikQQ';

export type RoomId = 'portfolio' | 'certificates';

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
  relatedLinks?: RelatedLink[];
  description: string;
  context: string;
  deliverables: string[];
  tools: string[];
  scopes: string[];
}

export const WORKS: readonly PortfolioWork[] = [
  {
    index: 0,
    room: 'portfolio',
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
    room: 'portfolio',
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
        label: 'Official Guidebook PDF',
        url: 'https://drive.google.com/file/d/1Sk1q_H0Vl5wNiEqdmTG--2mw4SCZBKHk/view',
        kind: 'PDF',
      },
      {
        label: 'Photobooth & Live Borders',
        url: 'https://drive.google.com/drive/folders/1hObwmDLYKZ6Zk7LkzKCuehEm9tHvddnk',
        kind: 'Drive Folder',
      },
      {
        label: 'Video Reels & Motion Portfolio',
        url: 'https://drive.google.com/drive/folders/18WS4XcD-5gCq2N5y0UmEeU-e0qfVUrCT',
        kind: 'Videos',
      },
    ],
    description:
      'Official digital invitation and event key visual for Bizception 2026 ("Turning Ideas to Impact") hosted by PIB College & HIMA Hi-Biz, integrating QR registration, custom iconography, and the Bizi mascot.',
    context:
      'Produced as part of a full visual identity package covering backdrops, 600×70cm banners, photobooth editorial frames, live stream borders, MC cue cards, and social media feeds.',
    deliverables: ['Invitation Visual', 'Event Banner', 'Photobooth Frame'],
    tools: ['Adobe Creative Suite', 'Canva', 'CapCut'],
    scopes: ['Creative Direction', 'Publication Design', 'Team Leadership'],
  },
  {
    index: 2,
    room: 'portfolio',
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
    room: 'portfolio',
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
    room: 'portfolio',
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
    room: 'portfolio',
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
    room: 'portfolio',
    title: 'Social & Content Plans',
    shortLabel: 'SISI BALI · @MORRISDOGFOOD · @KARIRDOSENCOM',
    role: 'Social Media Specialist & Content Planner',
    client: 'Lilit Artwear · @morrisdogfood · @karirdosencom',
    year: '2026',
    discipline: 'Social Media & Calendar',
    imageUrl: '/assets/drive/works/07_lilit_artwear.jpg',
    driveUrl:
      'https://drive.google.com/drive/folders/1xN01z43VgUfEcQUapTGcOXRCkgcHLquy',
    relatedLinks: [
      {
        label: 'Content Calendar & Planner (@Clarice)',
        url: 'https://docs.google.com/spreadsheets/d/1EkXw5S0b-cAqKe-8bo9tIA1YTL3noimFxi3ujs2m6tA/edit?usp=sharing',
        kind: 'Sheet',
      },
      {
        label: 'CP 2026 — @KARIRDOSENCOM',
        url: 'https://docs.google.com/spreadsheets/d/1k4y5NhHbrJLXmuGWmuk5H2uWgRJdnqgrEQUIcqoYuB4/edit?usp=sharing',
        kind: 'Sheet',
      },
      {
        label: 'CP 2026 — @MORRISDOGFOOD',
        url: 'https://docs.google.com/spreadsheets/d/1SMAdI6oH1F9bFtv0zjnubfeBJ3LdSZiXI8RdTAuh4gc/edit?usp=sharing',
        kind: 'Sheet',
      },
      {
        label: 'Draf Content Plan XYZ Team',
        url: 'https://docs.google.com/spreadsheets/d/1Plh3eakm_2N_KkPe9tXFNTuZLG1dXpk7Zau9RwuYsfA/edit?usp=sharing',
        kind: 'Sheet',
      },
      {
        label: 'Lilit Artwear Account Document',
        url: 'https://drive.google.com/file/d/1VoCjR_4etbTP9L6FKlOfGR7z_QU57r0c/view',
        kind: 'Drive File',
      },
      {
        label: 'Video Reels & Motion Portfolio',
        url: 'https://drive.google.com/drive/folders/18WS4XcD-5gCq2N5y0UmEeU-e0qfVUrCT',
        kind: 'Videos',
      },
    ],
    description:
      'End-to-end social media management, editorial content calendars, and growth tracking across Lilit Artwear (SISI Bali Agency — 3.1K views in 30 days), @morrisdogfood, and @karirdosencom.',
    context:
      'Includes live Google Sheets content planners, monthly posting schedules, hook/caption copywriting tracks, highlight cover systems, and CapCut video production pipelines.',
    deliverables: ['Content Calendar', 'IG Grid & Reels', 'Copywriting Plan'],
    tools: ['Google Sheets', 'CapCut', 'Canva & Figma'],
    scopes: ['SISI Bali Agency', '@karirdosencom', '@morrisdogfood'],
  },
  {
    index: 7,
    room: 'portfolio',
    title: 'EUPHORIA Guide Book',
    shortLabel: 'METHO CUP 2023 PUBLICATION',
    role: 'Product & Logo Design Publication',
    client: 'SMAK Methodist Jakarta',
    year: 'Nov 2023',
    discipline: 'Editorial Booklet',
    imageUrl: '/assets/drive/works/08_euphoria_guidebook.jpg',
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
    index: 8,
    room: 'portfolio',
    title: 'Merajut Rasa PP Bowl',
    shortLabel: 'PACKAGING DESIGN · FSRD',
    role: 'Packaging & Illustration Designer',
    client: 'PT Sumber Plastik Top × FSRD',
    year: '2026',
    discipline: 'Packaging Design',
    imageUrl: '/assets/drive/works/09_merajut_rasa_bowl.jpg',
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
    index: 9,
    room: 'portfolio',
    title: 'Bizception Cert Design',
    shortLabel: 'CERTIFICATE & MASCOT BRANDING',
    role: 'Media Creative Coordinator & Designer',
    client: 'HIMA HI-BIZ, PIB College',
    year: 'Des 2026',
    discipline: 'Certificate Branding',
    imageUrl: '/assets/drive/works/10_bizception_cert_design.jpg',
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
    index: 10,
    room: 'portfolio',
    title: 'Bizeption Guidebook',
    shortLabel: 'OFFICIAL CASE COMPETITION BOOK',
    role: 'Publication & Editorial Lead',
    client: 'PIB College × HI-BIZ × Jatiluwih',
    year: '2026',
    discipline: 'Editorial Design',
    imageUrl: '/assets/drive/works/11_bizception_guidebook.jpg',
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
];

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

export function getRoomItems(room: RoomId): readonly PortfolioWork[] {
  return room === 'certificates' ? CERTIFICATES : WORKS;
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
