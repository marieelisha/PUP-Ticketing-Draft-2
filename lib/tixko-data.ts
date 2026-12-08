export type BranchCode = 'M' | 'Q' | 'T' | 'S';

export interface BranchInfo {
  code: BranchCode;
  name: string;
  shortName: string;
  campusLabel: string;
  lineColorClass: string;
  badgeClass: string;
  tabTextClass: string;
  containerClass: string;
  dotClass: string;
  topAccentClass: string;
}

export const BRANCHES: Record<BranchCode, BranchInfo> = {
  M: {
    code: 'M',
    name: 'PUP Sta. Mesa',
    shortName: 'Sta. Mesa',
    campusLabel: 'Main Concourse',
    lineColorClass: 'bg-light-secondary text-light-on-secondary',
    badgeClass: 'bg-light-secondary text-light-on-secondary',
    tabTextClass: 'text-light-secondary',
    containerClass: 'bg-light-secondary-container text-light-on-secondary-container',
    dotClass: 'bg-light-secondary',
    topAccentClass: 'border-t-4 border-t-light-secondary',
  },
  Q: {
    code: 'Q',
    name: 'PUP Quezon City',
    shortName: 'Quezon City',
    campusLabel: 'North Campus',
    lineColorClass: 'bg-blue-line text-on-station-ink',
    badgeClass: 'bg-blue-line text-on-station-ink',
    tabTextClass: 'text-light-primary',
    containerClass: 'bg-light-primary-container text-light-on-primary-container',
    dotClass: 'bg-blue-line',
    topAccentClass: 'border-t-4 border-t-light-primary',
  },
  T: {
    code: 'T',
    name: 'PUP Taguig',
    shortName: 'Taguig',
    campusLabel: 'South Campus',
    lineColorClass: 'bg-yellow-line text-on-signal-yellow',
    badgeClass: 'bg-yellow-line text-on-signal-yellow',
    tabTextClass: 'text-warning',
    containerClass: 'bg-warning-container text-on-warning-container',
    dotClass: 'bg-yellow-line',
    topAccentClass: 'border-t-4 border-t-warning',
  },
  S: {
    code: 'S',
    name: 'PUP San Juan',
    shortName: 'San Juan',
    campusLabel: 'East Campus',
    lineColorClass: 'bg-success text-on-success',
    badgeClass: 'bg-success text-on-success',
    tabTextClass: 'text-success',
    containerClass: 'bg-success-container text-on-success-container',
    dotClass: 'bg-success',
    topAccentClass: 'border-t-4 border-t-success',
  },
};

export const EVENT_PHOTOS = [
  {
    id: 'tech_summit',
    label: 'Tech Summit Auditorium',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrCYCS-QJ0KExoMVjCvaPtAkb_ItM7AS6xArt02P9tqBOagUtIIICuy3j-f-7N6w1Eig4EDGpiMdCE6P-IqSXIktsZMeDGXfgT1U6h8pV9RP8-si5DNSAjVObq_Rebl0ZIV-oJlGdlhTdshqzKhzmUolOoAX9T9ChY8CL5NMxmb_ZrOapvRA4Ufs1SEwrruPtN0uhCKMVZaDc_nfk3pvc8VZuryIpmMHXNixxa2qt_XKqpU5wXe5j4txj97-',
  },
  {
    id: 'acoustic_night',
    label: 'Acoustic Night Stage',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrD6tiMb5VmsOtteAN6rRTfff_ca9IAEmtw0Lcalbwr-y8yYEZ2VG5IEP8qz5-9wFXiAx5M6SD1_4dGvVec4bk-nIg4tZrzteGc0aqT6rgQGfs8DGZ6xt4X_yXK5Wx0AUhBYSW512vjMhRhOSRaP6f0h4KsLAHgGA15eEO88Hjfphzp-RdxYMX8_VRyimmd41bdfMA8HyBL3MJMBp-Te3Vhn6BhNTzHM2wyaZ9BGpkhm_mkFbsEN91O86UtQgdJh3w',
  },
  {
    id: 'robotics_lab',
    label: 'Robotics & PCB Lab',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrCN5sEx9MJIl_tX_pOCZMEQe08na65RJSaMI99q65jLLAF3AFIRkZeb7km4S9OJ7aWqmPO9b3ikykuzKBK0jO0OWBOzsWM747tlGIZeycqUFcKW4kmpUw1WhgbPhpMXofFZAAQOTuZYmcRDBog2jcxmJGIe0NovZ_y07rjPDtA2BPSHimIyZljIgwNkDZgmdMcwoSKPQn5pHvJKqxZZnwux6KufoK__avQsCTy5qiBkSYEios1Ha765rJma524',
  },
  {
    id: 'design_lab',
    label: 'Design Systems Studio',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrDvnNa7ug5djcFfW8Gu0JoVY42BAmbRz1cxEDmKuPyNmjg6YcWA7TTsx67aY6EN7SZS9LUqHlQwp0sSJZIRr-I5OBjkE_8vruuZZfYCB05WA0YtRZYbmfTw4JUA4vwqOdFByDTLkTtUWYWJ2w2HShABqNAsdddftrRmlBtvnQ-1buNsUPtCg8ppdJ67WCjRsHClpsuIrgGLfbMthR2w6IfZhOL6q-ecCeRDXeBGWr6RKRAK7seBlOb4tpI',
  },
  {
    id: 'debate_forum',
    label: 'Civic Debate Forum',
    url: 'https://lh3.googleusercontent.com/aida/ALJJyrDix9F9DYk0urGOC9kiPNgQ2oG6vf4l7Cq04r7F9_dKkIU_X9x7sOEhhH8OoOQMe4oJjBHeiQc5dUdHP740LVB2L7lZ67z3XFNjstaxRNRGvdTDTAyGzsm6HkyoctNQv3duuFmNl72LXtxQ6SmFbAw_HQ4xkwUd2C947FIPWkCJ6f_MTXPL6KivzRWfkWvZWQX58ECF-cwEWAHOQxqh0o_oU-CIH2ZZlsMxBX1--QJ67rFWi2umcSu4CtfIy3I',
  },
];

export interface TicketTier {
  id: string;
  name: string;
  description: string;
  price: number; // 0 = FREE
  capacity: number;
  booked: number;
}

export interface RouteStop {
  time: string;
  title: string;
  subtitle: string;
  accent: 'primary' | 'secondary' | 'success';
}

export type EventStatus = 'PUBLISHED' | 'DRAFT' | 'CANCELLED';

export interface TixKoEvent {
  id: string;
  code: string;
  platformLabel: string;
  title: string;
  shortTitle: string;
  category: string;
  organizer: string;
  branch: BranchCode;
  eligibleBranches: BranchCode[];
  venue: string;
  shortVenue: string;
  dateLabel: string;
  shortDate: string;
  timeWindow: string;
  startTime: string;
  boardingTime: string;
  summary: string;
  description: string;
  imageUrl: string;
  featured: boolean;
  status: EventStatus;
  routeStops: RouteStop[];
  tiers: TicketTier[];
}

export type TicketStatus = 'upcoming' | 'past' | 'cancelled';

export interface BoardingPass {
  id: string;
  txkCode: string;
  eventId: string;
  eventTitle: string;
  branch: BranchCode;
  platform: string;
  venue: string;
  dateLabel: string;
  shortDate: string;
  eventTime: string;
  boardingTime: string;
  tierId: string;
  tierName: string;
  admissionLabel: string;
  admissionIsFree: boolean;
  imageUrl: string;
  status: TicketStatus;
  createdAt: string;
}

export interface AttendeeRecord {
  id: string;
  txkCode: string;
  studentName: string;
  branch: BranchCode;
  eventId: string;
  tierName: string;
  checkedIn: boolean;
}

export interface UserProfile {
  role: 'student' | 'organizer';
  fullName: string;
  email: string;
  studentNumber: string;
  collegeProgram: string;
  homeBranch: BranchCode;
  accessibleBranches: BranchCode[];
  orgName: string;
  orgCode: string;
  orgCollege: string;
  orgEmail: string;
  signedIn: boolean;
}

export const INITIAL_EVENTS: TixKoEvent[] = [
  {
    id: 'evt-ccis-tech-summit',
    code: 'EVT-CCIS-2026',
    platformLabel: 'PLATFORM 04',
    title: 'CCIS Tech Summit 2026: All Aboard AI',
    shortTitle: 'CCIS Tech Summit 2026',
    category: 'Featured Express',
    organizer: 'CCIS STUDENT COUNCIL',
    branch: 'M',
    eligibleBranches: ['M', 'Q', 'T', 'S'],
    venue: 'Claro M. Recto Hall, 4F',
    shortVenue: 'Claro M. Recto',
    dateLabel: 'Fri, Dec 12, 2026',
    shortDate: 'Dec 12',
    timeWindow: '09:00 – 16:30',
    startTime: '09:00 AM',
    boardingTime: '08:30 AM',
    summary:
      'Student keynotes, practical AI workshops, and capstone transit demos at Claro M. Recto Hall.',
    description:
      'A full-day campus summit exploring practical AI engineering, open-source transit data, and student capstone showcases—all without a single paper sign-in sheet.',
    imageUrl: EVENT_PHOTOS[0].url,
    featured: true,
    status: 'PUBLISHED',
    routeStops: [
      {
        time: '09:00 AM',
        title: 'Opening Keynote',
        subtitle: 'Applied AI at PUP',
        accent: 'primary',
      },
      {
        time: '11:30 AM',
        title: 'Lab Car Workshop',
        subtitle: 'Hands-on model eval',
        accent: 'secondary',
      },
      {
        time: '02:00 PM',
        title: 'Capstone Expo',
        subtitle: 'Student transit demos',
        accent: 'success',
      },
    ],
    tiers: [
      {
        id: 'tier-express',
        name: 'General Express Pass',
        description: 'Full-day keynote & expo access',
        price: 0,
        capacity: 130,
        booked: 96,
      },
      {
        id: 'tier-workshop',
        name: 'Hands-On Lab Car',
        description: 'Includes afternoon AI workshop seat',
        price: 50,
        capacity: 50,
        booked: 42,
      },
      {
        id: 'tier-vip',
        name: 'VIP Front Car',
        description: 'Reserved front row + speaker lunch',
        price: 150,
        capacity: 20,
        booked: 20,
      },
    ],
  },
  {
    id: 'evt-acoustic-night',
    code: 'EVT-QC-042',
    platformLabel: 'PLATFORM 02',
    title: 'Tanghalang PUP: Acoustic Night',
    shortTitle: 'Tanghalang PUP: Acoustic Night',
    category: 'Performance',
    organizer: 'PUP QC CULTURAL GUILD',
    branch: 'Q',
    eligibleBranches: ['M', 'Q', 'T', 'S'],
    venue: 'PUP Quezon City Amphitheater',
    shortVenue: 'QC Amphitheater',
    dateLabel: 'Mon, Dec 14, 2026',
    shortDate: 'Dec 14',
    timeWindow: '18:00 – 21:00',
    startTime: '06:00 PM',
    boardingTime: '05:30 PM',
    summary: 'PUP Quezon City Amphitheater. Open to all branches.',
    description:
      'An open-air twilight showcase featuring student songwriters, indie ensembles, and spoken word performers from across PUP Quezon City and visiting branch chapters.',
    imageUrl: EVENT_PHOTOS[1].url,
    featured: false,
    status: 'PUBLISHED',
    routeStops: [
      {
        time: '06:00 PM',
        title: 'Gate Open & Soundcheck',
        subtitle: 'Acoustic lounge sets',
        accent: 'primary',
      },
      {
        time: '07:15 PM',
        title: 'Campus Ensemble Showcase',
        subtitle: 'Student songwriters',
        accent: 'secondary',
      },
      {
        time: '08:30 PM',
        title: 'Open Mic Encore',
        subtitle: 'All-branch jam',
        accent: 'success',
      },
    ],
    tiers: [
      {
        id: 'tier-lawn',
        name: 'Amphitheater General',
        description: 'Open amphitheater seating',
        price: 0,
        capacity: 110,
        booked: 101,
      },
      {
        id: 'tier-front',
        name: 'Stage Front Pass',
        description: 'Reserved front bench + lyric zine',
        price: 40,
        capacity: 30,
        booked: 30,
      },
    ],
  },
  {
    id: 'evt-robotics-lab',
    code: 'EVT-TAG-089',
    platformLabel: 'LAB 02',
    title: 'Taguig Robotics & PCB Lab',
    shortTitle: 'Taguig Robotics & PCB Lab',
    category: 'Workshop',
    organizer: 'ECE ROBOTICS SOCIETY',
    branch: 'T',
    eligibleBranches: ['M', 'Q', 'T', 'S'],
    venue: 'Engineering Lab 2, PUP Taguig',
    shortVenue: 'Engineering Lab 2',
    dateLabel: 'Wed, Dec 16, 2026',
    shortDate: 'Dec 16',
    timeWindow: '13:30 – 17:00',
    startTime: '01:30 PM',
    boardingTime: '01:00 PM',
    summary: 'Engineering Lab 2, PUP Taguig. Hardware kit included.',
    description:
      'Hands-on microcontroller soldering, PCB trace debugging, and autonomous line-follower calibration led by PUP Taguig robotics mentors.',
    imageUrl: EVENT_PHOTOS[2].url,
    featured: false,
    status: 'PUBLISHED',
    routeStops: [
      {
        time: '01:30 PM',
        title: 'Hardware Kit Issue',
        subtitle: 'Bench assignment & safety',
        accent: 'primary',
      },
      {
        time: '02:30 PM',
        title: 'PCB Assembly Run',
        subtitle: 'Soldering & sensor test',
        accent: 'secondary',
      },
      {
        time: '04:00 PM',
        title: 'Line-Follower Trials',
        subtitle: 'Timed track runs',
        accent: 'success',
      },
    ],
    tiers: [
      {
        id: 'tier-kit',
        name: 'Bench 04 • Kit Pass',
        description: 'Includes shared bench + PCB hardware kit',
        price: 50,
        capacity: 60,
        booked: 42,
      },
      {
        id: 'tier-observer',
        name: 'Gallery Observer',
        description: 'Demo track viewing without kit',
        price: 0,
        capacity: 40,
        booked: 40,
      },
    ],
  },
  {
    id: 'evt-design-lab',
    code: 'EVT-SM-114',
    platformLabel: 'PLATFORM 01',
    title: 'Design Systems Lab: PUP',
    shortTitle: 'Design Systems Lab',
    category: 'Design Lab',
    organizer: 'CCIS DESIGN COLLECTIVE',
    branch: 'M',
    eligibleBranches: ['M', 'Q', 'T', 'S'],
    venue: 'Hasmin AVR, PUP Sta. Mesa',
    shortVenue: 'Hasmin AVR',
    dateLabel: 'Sun, Dec 20, 2026',
    shortDate: 'Dec 20',
    timeWindow: '14:00 – 17:30',
    startTime: '02:00 PM',
    boardingTime: '01:30 PM',
    summary: 'Hasmin AVR, Sta. Mesa. Open to all PUP branches.',
    description:
      'Build reusable component tokens, transit-inspired typographic scales, and accessible campus product interfaces in a practical studio session.',
    imageUrl: EVENT_PHOTOS[3].url,
    featured: false,
    status: 'PUBLISHED',
    routeStops: [
      {
        time: '02:00 PM',
        title: 'Token Foundations',
        subtitle: 'Color & type math',
        accent: 'primary',
      },
      {
        time: '03:15 PM',
        title: 'Component Sprint',
        subtitle: 'Tickets & interactive states',
        accent: 'secondary',
      },
      {
        time: '04:45 PM',
        title: 'Critique Station',
        subtitle: 'Live accessibility review',
        accent: 'success',
      },
    ],
    tiers: [
      {
        id: 'tier-studio',
        name: 'Studio Workshop Seat',
        description: 'Hands-on Figma & code token templates',
        price: 0,
        capacity: 80,
        booked: 56,
      },
    ],
  },
  {
    id: 'evt-debate-forum',
    code: 'EVT-SJ-078',
    platformLabel: 'GATE A',
    title: 'San Juan Civic Debate Forum',
    shortTitle: 'San Juan Debate Forum',
    category: 'Forum',
    organizer: 'PUP SAN JUAN DEBATE SOCIETY',
    branch: 'S',
    eligibleBranches: ['M', 'Q', 'T', 'S'],
    venue: 'Multi-Purpose Hall, PUP San Juan',
    shortVenue: 'Multi-Purpose Hall',
    dateLabel: 'Fri, Dec 18, 2026',
    shortDate: 'Dec 18',
    timeWindow: '10:00 – 15:00',
    startTime: '10:00 AM',
    boardingTime: '09:30 AM',
    summary: 'Multi-Purpose Hall, San Juan. Inter-branch civic policy rounds.',
    description:
      'Cross-campus parliamentary debate on urban mobility, student governance, and digital campus infrastructure.',
    imageUrl: EVENT_PHOTOS[4].url,
    featured: false,
    status: 'PUBLISHED',
    routeStops: [
      {
        time: '10:00 AM',
        title: 'Opening Motion',
        subtitle: 'Campus mobility briefing',
        accent: 'primary',
      },
      {
        time: '12:30 PM',
        title: 'Semifinal Rounds',
        subtitle: 'Inter-branch panels',
        accent: 'secondary',
      },
      {
        time: '03:00 PM',
        title: 'Grand Adjudication',
        subtitle: 'Awards & open forum',
        accent: 'success',
      },
    ],
    tiers: [
      {
        id: 'tier-gallery',
        name: 'Gallery Seat',
        description: 'Main hall audience admission',
        price: 0,
        capacity: 90,
        booked: 76,
      },
    ],
  },
  {
    id: 'evt-hackathon-kickoff',
    code: 'EVT-2026-019',
    platformLabel: 'PLATFORM 03',
    title: 'Iskolar Hackathon Kickoff',
    shortTitle: 'Iskolar Hackathon Kickoff',
    category: 'Workshop / Hackathon',
    organizer: 'CCIS STUDENT COUNCIL',
    branch: 'M',
    eligibleBranches: ['M', 'Q', 'T', 'S'],
    venue: 'Hasmin AVR, PUP Sta. Mesa',
    shortVenue: 'Hasmin AVR',
    dateLabel: 'Mon, Jan 18, 2027',
    shortDate: 'Jan 18',
    timeWindow: '09:00 – 17:00',
    startTime: '09:00 AM',
    boardingTime: '08:30 AM',
    summary: 'Hasmin AVR, Sta. Mesa. 24-hour campus civic tech sprint kickoff.',
    description:
      'Team formation, challenge track briefings, and API sandbox setup for PUP student builders across all branches.',
    imageUrl: EVENT_PHOTOS[2].url,
    featured: false,
    status: 'DRAFT',
    routeStops: [
      {
        time: '09:00 AM',
        title: 'Track Briefing',
        subtitle: 'Transit & campus tools',
        accent: 'primary',
      },
      {
        time: '11:00 AM',
        title: 'Team Matchmaking',
        subtitle: 'Cross-college squads',
        accent: 'secondary',
      },
      {
        time: '02:00 PM',
        title: 'Mentor Office Hours',
        subtitle: 'Architecture review',
        accent: 'success',
      },
    ],
    tiers: [
      {
        id: 'tier-hack-express',
        name: 'General Express Pass',
        description: 'Opening track briefing & team mixer',
        price: 0,
        capacity: 80,
        booked: 0,
      },
      {
        id: 'tier-hack-builder',
        name: 'Builder Lab Seat',
        description: 'Dedicated table power + hardware loaner',
        price: 50,
        capacity: 30,
        booked: 0,
      },
      {
        id: 'tier-hack-mentor',
        name: 'Mentor Front Car',
        description: 'Priority mentor table & meal pass',
        price: 120,
        capacity: 10,
        booked: 0,
      },
    ],
  },
];

export const INITIAL_TICKETS: BoardingPass[] = [
  {
    id: 'pass-1',
    txkCode: 'TXK-2026-0842',
    eventId: 'evt-ccis-tech-summit',
    eventTitle: 'CCIS Tech Summit 2026',
    branch: 'M',
    platform: 'PLATFORM 04',
    venue: 'Claro M. Recto Hall',
    dateLabel: 'Dec 12, 09:00 AM',
    shortDate: 'DEC 12',
    eventTime: '09:00 AM',
    boardingTime: '08:30 AM',
    tierId: 'tier-express',
    tierName: 'General Express',
    admissionLabel: 'Free Pass',
    admissionIsFree: true,
    imageUrl: EVENT_PHOTOS[0].url,
    status: 'upcoming',
    createdAt: '2026-12-01T09:00:00Z',
  },
  {
    id: 'pass-2',
    txkCode: 'TXK-2026-0915',
    eventId: 'evt-robotics-lab',
    eventTitle: 'Taguig Robotics & PCB Lab',
    branch: 'T',
    platform: 'LAB 02',
    venue: 'Engineering Lab 2',
    dateLabel: 'Dec 16, 01:30 PM',
    shortDate: 'DEC 16',
    eventTime: '01:30 PM',
    boardingTime: '01:00 PM',
    tierId: 'tier-kit',
    tierName: 'Bench 04 • Kit',
    admissionLabel: '₱50 Paid',
    admissionIsFree: false,
    imageUrl: EVENT_PHOTOS[2].url,
    status: 'upcoming',
    createdAt: '2026-12-02T11:30:00Z',
  },
  {
    id: 'pass-3',
    txkCode: 'TXK-2026-0978',
    eventId: 'evt-debate-forum',
    eventTitle: 'San Juan Civic Debate Forum',
    branch: 'S',
    platform: 'GATE A',
    venue: 'Multi-Purpose Hall',
    dateLabel: 'Dec 18, 10:00 AM',
    shortDate: 'DEC 18',
    eventTime: '10:00 AM',
    boardingTime: '09:30 AM',
    tierId: 'tier-gallery',
    tierName: 'Gallery Seat',
    admissionLabel: 'Free Pass',
    admissionIsFree: true,
    imageUrl: EVENT_PHOTOS[4].url,
    status: 'upcoming',
    createdAt: '2026-12-03T14:15:00Z',
  },
  {
    id: 'pass-4',
    txkCode: 'TXK-2026-0411',
    eventId: 'evt-general-assembly',
    eventTitle: 'PUP General Assembly 2026',
    branch: 'M',
    platform: 'MAIN HALL',
    venue: 'Bulwagang Balagtas',
    dateLabel: 'Nov 18, 09:00 AM',
    shortDate: 'NOV 18',
    eventTime: '09:00 AM',
    boardingTime: '08:30 AM',
    tierId: 'tier-ga',
    tierName: 'General Express',
    admissionLabel: 'Attended',
    admissionIsFree: true,
    imageUrl: EVENT_PHOTOS[0].url,
    status: 'past',
    createdAt: '2026-11-10T08:00:00Z',
  },
  {
    id: 'pass-5',
    txkCode: 'TXK-2026-0302',
    eventId: 'evt-debate-preview',
    eventTitle: 'San Juan Debate Preview',
    branch: 'S',
    platform: 'GATE A',
    venue: 'PUP San Juan',
    dateLabel: 'Nov 04, 10:00 AM',
    shortDate: 'NOV 04',
    eventTime: '10:00 AM',
    boardingTime: '09:30 AM',
    tierId: 'tier-gallery',
    tierName: 'Gallery Seat',
    admissionLabel: 'Released back to pool',
    admissionIsFree: true,
    imageUrl: EVENT_PHOTOS[4].url,
    status: 'cancelled',
    createdAt: '2026-10-28T10:00:00Z',
  },
];

export const INITIAL_ATTENDEES: AttendeeRecord[] = [
  {
    id: 'att-1',
    txkCode: 'TXK-2026-0842',
    studentName: 'Mikaela Santos',
    branch: 'M',
    eventId: 'evt-ccis-tech-summit',
    tierName: 'General Express',
    checkedIn: true,
  },
  {
    id: 'att-2',
    txkCode: 'TXK-2026-0843',
    studentName: 'Rafael Mendoza',
    branch: 'T',
    eventId: 'evt-ccis-tech-summit',
    tierName: 'Hands-On Lab Car',
    checkedIn: false,
  },
  {
    id: 'att-3',
    txkCode: 'TXK-2026-0844',
    studentName: 'Camille Reyes',
    branch: 'Q',
    eventId: 'evt-ccis-tech-summit',
    tierName: 'General Express',
    checkedIn: false,
  },
  {
    id: 'att-4',
    txkCode: 'TXK-2026-0845',
    studentName: 'Paolo Bautista',
    branch: 'S',
    eventId: 'evt-ccis-tech-summit',
    tierName: 'VIP Front Car',
    checkedIn: true,
  },
  {
    id: 'att-5',
    txkCode: 'TXK-2026-0846',
    studentName: 'Bianca Lim',
    branch: 'M',
    eventId: 'evt-ccis-tech-summit',
    tierName: 'Hands-On Lab Car',
    checkedIn: false,
  },
];

export const INITIAL_PROFILE: UserProfile = {
  role: 'student',
  fullName: 'Mikaela Santos',
  email: 'mikaela.santos@iskolarngbayan.pup.edu.ph',
  studentNumber: '2023-04192-MN-0',
  collegeProgram: 'CCIS • BS Information Technology 3-1',
  homeBranch: 'M',
  accessibleBranches: ['M', 'Q', 'T'],
  orgName: 'CCIS Student Council',
  orgCode: 'ORG-CCIS-2026',
  orgCollege: 'College of Computer and Information Sciences • PUP Sta. Mesa',
  orgEmail: 'ccis.council@pup.edu.ph',
  signedIn: true,
};

export function getEventStats(evt: TixKoEvent) {
  const totalCapacity = evt.tiers.reduce((sum, t) => sum + t.capacity, 0);
  const totalBooked = evt.tiers.reduce((sum, t) => sum + t.booked, 0);
  const remaining = Math.max(0, totalCapacity - totalBooked);
  const fillPercent = totalCapacity > 0 ? Math.round((totalBooked / totalCapacity) * 100) : 0;
  return { totalCapacity, totalBooked, remaining, fillPercent };
}
