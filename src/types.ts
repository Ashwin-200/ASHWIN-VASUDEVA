export interface Project {
  id: string;
  title: string;
  category: 'Automotive Venture' | 'BCA & Tech' | 'Business & Management' | 'Innovation';
  status: 'In Progress / Upcoming' | 'Completed Prototype' | 'Concept & Planning';
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  metrics?: string;
  iconName: string;
  featured?: boolean;
  businessImpact?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    level: number; // 0 - 100
    experience: string;
    description: string;
  }[];
}

export interface HobbyItem {
  id: string;
  title: string;
  category: string;
  icon: string;
  description: string;
  lessonsForManagement: string;
  tags: string[];
}

export interface AutomobileVentureDetail {
  ventureName: string;
  codename: string;
  tagline: string;
  vision: string;
  problemStatement: string;
  solutionPillars: {
    title: string;
    description: string;
    icon: string;
  }[];
  roadmapStages: {
    phase: string;
    title: string;
    timeline: string;
    status: 'completed' | 'in-progress' | 'planned';
    items: string[];
  }[];
  targetMarket: string[];
  competitiveEdge: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  inquiryType: 'Business Collaboration' | 'Automobile Project' | 'Tech Project' | 'Networking' | 'General';
}
