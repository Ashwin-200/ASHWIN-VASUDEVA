import { Project, SkillCategory, HobbyItem, AutomobileVentureDetail } from '../types';

export const PERSONAL_INFO = {
  name: 'Ashwin Vasudev',
  shortBio: '1st Year BCA Student at CAIAS | Aspiring Automobile Business Entrepreneur | Strategist & Creative Problem Solver',
  longBio: 'I am Ashwin Vasudev, a 1st year Bachelor of Computer Applications (BCA) student at Christ Academy Institute for Advanced Studies (CAIAS). Driven by a passion for business strategy, management, and technology, I am currently architecting an innovative automobile business venture designed to revolutionize vehicle care, fleet intelligence, and customer trust. Beyond academics, outdoor sports fuel my discipline, competitive drive, and collaborative leadership.',
  email: 'ashwinvasudev861@gmail.com',
  academicEmail: 'ashwinv.260144@bca.caias.in',
  phone: '8867121884',
  formattedPhone: '+91 88671 21884',
  institution: 'Christ Academy Institute for Advanced Studies (CAIAS)',
  location: 'Bengaluru, Karnataka, India',
  degree: 'Bachelor of Computer Applications (BCA)',
  year: '1st Year Student (2025 - Present)',
  primaryInterests: [
    'Automotive Business & Mobility Ecosystems',
    'Strategic Business Management & Planning',
    'Creative Problem Solving & Systems Design',
    'Computer Applications & Software Foundations',
    'Outdoor Athletics & Team Leadership'
  ],
  stats: [
    { label: 'Current Education', value: '1st Year BCA', sub: 'CAIAS College' },
    { label: 'Key Venture', value: 'Automobile Startup', sub: 'In Development' },
    { label: 'Core Competency', value: 'Management & Strategy', sub: 'High Execution' },
    { label: 'Personal Style', value: 'Outdoor Enthusiast', sub: 'Athletic Leadership' }
  ]
};

export const AUTOMOBILE_VENTURE: AutomobileVentureDetail = {
  ventureName: 'AutoMatrix / AutoVenture Solutions',
  codename: 'Project Velocity',
  tagline: 'Transforming Automotive Servicing, Ownership & Business Operations Through Technology & Transparent Management',
  vision: 'To build a high-trust, digitally integrated automotive platform that connects vehicle owners, local certified garages, spare-part logistics, and emergency breakdown assistance with transparent pricing, predictive maintenance schedules, and quality assurance.',
  problemStatement: 'Vehicle owners face fragmented service quotes, opaque maintenance records, untrusted spare parts, and lack of streamlined logistics. Independent workshops struggle with digital inventory, booking systems, and customer retention.',
  solutionPillars: [
    {
      title: 'Digitized Vehicle Health & Service Pass',
      description: 'Centralized digital maintenance ledger recording real-time service logs, authentic component replacements, and mileage-based reminders.',
      icon: 'ShieldCheck'
    },
    {
      title: 'Smart Garage & Workshop Management',
      description: 'Streamlined ERP for automotive mechanics and workshop managers to track bay availability, technician time, and genuine inventory dispatch.',
      icon: 'Wrench'
    },
    {
      title: 'Transparent Pricing & Fair Quoting Engine',
      description: 'Predictable cost estimator eliminating hidden overheads for end-consumers and boosting commercial reliability.',
      icon: 'Calculator'
    },
    {
      title: 'Rapid On-Demand Breakdown Network',
      description: 'Geo-located roadside assistance dispatch linking stranded motorists with the nearest verified mobile service units.',
      icon: 'Navigation'
    }
  ],
  roadmapStages: [
    {
      phase: 'Phase 1',
      title: 'Market Research & Feasibility Analysis',
      timeline: 'Q1 - Q2 (Current Focus)',
      status: 'in-progress',
      items: [
        'Surveyed 50+ local vehicle owners and 15 independent multi-brand garages in Bengaluru',
        'Analyzed pricing discrepancies in spare part supply chains',
        'Defined core business model canvas and unit economics'
      ]
    },
    {
      phase: 'Phase 2',
      title: 'System Architecture & Prototype Design',
      timeline: 'Q3',
      status: 'in-progress',
      items: [
        'Designing web-based workshop management portal and customer booking interface',
        'Database schemas for vehicle profiles, job cards, and invoice workflows',
        'Drafting supplier partnership framework for certified automobile components'
      ]
    },
    {
      phase: 'Phase 3',
      title: 'Pilot Launch & Workshop Onboarding',
      timeline: 'Q4',
      status: 'planned',
      items: [
        'Selective onboarding of 10 pilot garages in targeted urban hubs',
        'Closed-beta testing of instant quote estimator and customer tracking',
        'Customer satisfaction and feedback iteration loop'
      ]
    },
    {
      phase: 'Phase 4',
      title: 'Scale & Fleet Partnerships',
      timeline: 'Upcoming Year',
      status: 'planned',
      items: [
        'Expanding to commercial fleet maintenance contracts',
        'Automated parts replenishment logistics integration',
        'Mobile app rollout for iOS and Android'
      ]
    }
  ],
  targetMarket: [
    'Urban 2-Wheeler and 4-Wheeler Personal Vehicle Owners',
    'Independent Multi-Brand Workshops & Auto Service Centers',
    'Small Commercial Delivery Fleets & Rideshare Drivers',
    'Automotive Enthusiasts Seeking Transparent Tuning & Repairs'
  ],
  competitiveEdge: [
    'Founder-led passion blending BCA software fundamentals with hands-on business operations',
    'Hyper-local workshop empowerment rather than predatory marketplace commissions',
    'Zero-confusion maintenance pricing & customer-first transparency'
  ]
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'automobile-venture',
    title: 'Automobile Service & Business Platform',
    category: 'Automotive Venture',
    status: 'In Progress / Upcoming',
    featured: true,
    tagline: 'Next-generation tech platform connecting vehicle owners with certified workshops and reliable logistics.',
    description: 'An upcoming venture engineered to modernize automotive repair management, vehicle lifecycle tracking, and smart garage scheduling. Combines business planning with modern web technology.',
    highlights: [
      'Comprehensive business plan, financial modeling, and workshop operational blueprint',
      'Interactive service cost calculator and real-time maintenance scheduling concept',
      'Digital service book to retain vehicle resale value through verified history',
      'Targeting automotive pain points in urban commuter corridors'
    ],
    technologies: ['Business Planning', 'Management Strategy', 'Market Research', 'React & Web Tech', 'Database Systems'],
    metrics: 'Active Planning & Blueprinting Phase',
    iconName: 'Car',
    businessImpact: 'Aims to reduce customer service turnaround time by 30% and eliminate opaque repair quotes.'
  },
  {
    id: 'smart-fleet-manager',
    title: 'Automotive Fleet & Inventory Manager',
    category: 'BCA & Tech',
    status: 'Completed Prototype',
    featured: true,
    tagline: 'Interactive system for tracking vehicle statuses, repair parts inventory, and maintenance logs.',
    description: 'Developed as part of computer application studies to understand database relationships in automotive inventory, tracking fuel logs, scheduled overhauls, and spare part re-orders.',
    highlights: [
      'Relational schema design for parts inventory, mechanics, and vehicle logs',
      'Dynamic dashboard providing maintenance alerts based on mileage thresholds',
      'Automated invoice generation with tax calculations and parts cost breakdowns'
    ],
    technologies: ['C/C++ Logic', 'Database Design', 'JavaScript', 'HTML5/Tailwind', 'Data Structures'],
    metrics: 'Functional Web & DB Prototype',
    iconName: 'Wrench',
    businessImpact: 'Simulates 99% accuracy in automated inventory deduction upon work order closure.'
  },
  {
    id: 'caias-hub',
    title: 'CAIAS Academic & Peer Study Hub',
    category: 'BCA & Tech',
    status: 'Completed Prototype',
    featured: false,
    tagline: 'Collaborative resource and timetable organizer tailored for BCA students at CAIAS.',
    description: 'A student-centered productivity tool designed to help 1st year BCA peers manage subject assignments, lab schedules, exam syllabus milestones, and coding challenge links.',
    highlights: [
      'Clean schedule visualizer for CAIAS semester lectures and lab sessions',
      'Subject-wise resource repository and quick revision note sharing',
      'Task priority matrix prioritizing high-impact coding assignments'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Local Storage Persistence'],
    metrics: 'Designed for 1st Year BCA Batch',
    iconName: 'GraduationCap',
    businessImpact: 'Streamlines academic task organization and peer collaboration.'
  },
  {
    id: 'business-roi-calculator',
    title: 'Automotive Business ROI & Margin Estimator',
    category: 'Business & Management',
    status: 'Completed Prototype',
    featured: false,
    tagline: 'Interactive financial modeling tool for projecting garage revenue, labor hours, and component margins.',
    description: 'Built to assist in the feasibility study of the automobile startup, calculating break-even points, monthly overhead, technician utilization rates, and profit per service bay.',
    highlights: [
      'Interactive slider controls for parts markup, technician wage rates, and daily bay occupancy',
      'Instant break-even analysis charts and visual margin breakdown',
      'Exportable financial summary report for business proposals'
    ],
    technologies: ['Financial Modeling', 'Creative Problem Solving', 'TypeScript', 'Interactive UI'],
    metrics: 'Used for Venture Planning',
    iconName: 'TrendingUp',
    businessImpact: 'Provides instant visual feedback on operational sensitivity and pricing models.'
  },
  {
    id: 'sports-squad-manager',
    title: 'Outdoor Sports Tournament & Squad Coordinator',
    category: 'Innovation',
    status: 'Completed Prototype',
    featured: false,
    tagline: 'Field sports scheduler and team strategy board built from a sports enthusiast’s perspective.',
    description: 'Combines Ashwin’s passion for outdoor sports with software tools to coordinate team rosters, match scheduling, batting/fielding line-ups, and live match score tracking.',
    highlights: [
      'Team rotation and stamina management tracker for tournament games',
      'Instant league table generation and point differential calculations',
      'Applied leadership and tactical sports planning to digital coordination'
    ],
    technologies: ['Team Management', 'Sports Logistics', 'UI/UX Design', 'JavaScript'],
    metrics: 'Tested with Local Sports Groups',
    iconName: 'Trophy',
    businessImpact: 'Reduces match organization chaos and enhances team accountability.'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'management-strategy',
    name: 'Management & Business Planning',
    icon: 'Briefcase',
    description: 'Strategic vision, market feasibility, resource allocation, and practical execution.',
    skills: [
      {
        name: 'Business Strategy & Planning',
        level: 92,
        experience: 'Core Strength',
        description: 'Formulating end-to-end business models, market positioning, and revenue planning.'
      },
      {
        name: 'Creative Problem Solving',
        level: 95,
        experience: 'Key Differentiator',
        description: 'Analyzing bottlenecks with lateral thinking and designing actionable, cost-effective solutions.'
      },
      {
        name: 'Team Coordination & Leadership',
        level: 88,
        experience: 'Proven in Sports & Projects',
        description: 'Motivating groups, delegating based on strengths, and ensuring deadline adherence.'
      },
      {
        name: 'Operations & Process Optimization',
        level: 85,
        experience: 'Applied Knowledge',
        description: 'Structuring workflows to eliminate waste, improve turnaround times, and boost customer trust.'
      }
    ]
  },
  {
    id: 'tech-bca',
    name: 'BCA & Technical Capabilities',
    icon: 'Code2',
    description: 'Foundational computer applications, programming paradigms, and software systems.',
    skills: [
      {
        name: 'Web Technologies (HTML5 / CSS3 / JS / React)',
        level: 82,
        experience: 'Active Learning & Building',
        description: 'Crafting responsive, clean user interfaces and interactive web components.'
      },
      {
        name: 'Programming Fundamentals (C, Python, Logic)',
        level: 80,
        experience: 'Academic & Projects',
        description: 'Core algorithm design, structured programming, control flow, and data management.'
      },
      {
        name: 'Database Concepts & SQL',
        level: 78,
        experience: 'Applied in Studies',
        description: 'Entity-relationship modeling, table schema design, and query optimization.'
      },
      {
        name: 'Computer Applications & Systems',
        level: 84,
        experience: '1st Year BCA Curriculum',
        description: 'Software lifecycle understanding, operating systems, hardware architecture, and office productivity suites.'
      }
    ]
  },
  {
    id: 'automobile-domain',
    name: 'Automobile Sector & Mobility Passion',
    icon: 'Car',
    description: 'Deep enthusiasm and applied research in the automotive aftermarket and vehicle ecosystem.',
    skills: [
      {
        name: 'Automotive Aftermarket & Service Dynamics',
        level: 90,
        experience: 'In-Depth Research',
        description: 'Understanding workshop operations, diagnostics workflows, and spare parts supply chains.'
      },
      {
        name: 'Customer Experience in Mobility',
        level: 88,
        experience: 'Venture Blueprinting',
        description: 'Designing transparent quoting, vehicle progress tracking, and trust-building touchpoints.'
      },
      {
        name: 'Fleet & Vehicle Lifecycle Concepts',
        level: 82,
        experience: 'Study & Analysis',
        description: 'Preventive maintenance cycles, depreciation modeling, and emergency breakdown protocols.'
      }
    ]
  },
  {
    id: 'sports-mindset',
    name: 'Outdoor Sports & Athletic Discipline',
    icon: 'Target',
    description: 'How athletic habits translate directly into agile management and mental stamina.',
    skills: [
      {
        name: 'High-Pressure Decision Making',
        level: 90,
        experience: 'On the Field & in Life',
        description: 'Staying composed, evaluating rapid tactical shifts, and executing under tight constraints.'
      },
      {
        name: 'Endurance & Work Ethic',
        level: 92,
        experience: 'Daily Habit',
        description: 'Consistent daily discipline, physical fitness, and relentless pursuit of goals.'
      },
      {
        name: 'Sportsmanship & Collaboration',
        level: 94,
        experience: 'Core Value',
        description: 'Building camaraderie, handling setbacks constructively, and celebrating collective team wins.'
      }
    ]
  }
];

export const HOBBIES_DATA: HobbyItem[] = [
  {
    id: 'cricket',
    title: 'Outdoor Cricket & Match Tactics',
    category: 'Team Sport',
    icon: 'Activity',
    description: 'Actively playing competitive outdoor cricket, focusing on game reading, field placement strategy, and match momentum control.',
    lessonsForManagement: 'Teaches strategic field positioning, patience during rebuilding phases, and capitalizing on quick scoring opportunities.',
    tags: ['Teamwork', 'Tactical Focus', 'Match Awareness', 'Communication']
  },
  {
    id: 'football',
    title: 'Football & Spatial Agility',
    category: 'High-Pace Athletics',
    icon: 'Flame',
    description: 'Playing outdoor football to build stamina, spatial awareness, rapid ball distribution, and defensive coordination.',
    lessonsForManagement: 'Cultivates split-second decision making, anticipation of teammate movements, and non-stop work rate.',
    tags: ['Speed', 'Spatial Awareness', 'Stamina', 'Synergy']
  },
  {
    id: 'badminton',
    title: 'Outdoor Badminton & Reflex Conditioning',
    category: 'Precision Sport',
    icon: 'Zap',
    description: 'Engaging in singles and doubles outdoor badminton matches to sharpen reaction speed, footwork, and precise shot placement.',
    lessonsForManagement: 'Hones micro-adjustments, immediate recovery after an error, and reading opponent psychology.',
    tags: ['Reflexes', 'Precision', 'Agility', 'Mental Focus']
  },
  {
    id: 'fitness-athletics',
    title: 'Outdoor Running & Physical Conditioning',
    category: 'Discipline & Fitness',
    icon: 'Shield',
    description: 'Regular outdoor morning runs and functional bodyweight conditioning to maintain high physical energy and mental clarity.',
    lessonsForManagement: 'Instills self-discipline, goal setting over long distances, and the power of incremental daily progress.',
    tags: ['Endurance', 'Consistency', 'Mental Fortitude', 'Energy']
  }
];
