export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Major' | 'Mini';
  type: string;
  image: string;
  techStack: string[];
  features: string[];
  problemStatement: string;
  solution: string;
  architectureDetails: string[];
  challenges: string[];
  learnings: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: string;
    iconName: string;
    highlight?: string;
  }[];
}

export interface TimelineItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  duration: string;
  roleType: string;
  description: string;
  highlights: string[];
  badgeText: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  description: string;
  skillsLearned: string[];
  credentialBadge: string;
}
