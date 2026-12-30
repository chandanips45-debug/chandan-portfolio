export type PortfolioItemKind = 'project' | 'case-study';

export type ProjectCategory =
  | 'All'
  | 'YouTube Projects'
  | 'Case Studies'
  | 'BI & Dashboards'
  | 'SQL & Analytics'
  | 'Strategy';

export interface ImpactMetric {
  id: string;
  label: string;
  before: string;
  after: string;
  change: string;
}

export interface PortfolioItem {
  id: string;
  kind: PortfolioItemKind;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All' | 'YouTube Projects' | 'Case Studies'>;
  client: string;
  industry: string;
  year: string;
  duration: string;
  featured: boolean;
  youtubeUrl?: string;
  coverImage?: string;
  headlineMetric: string;
  headlineMetricLabel: string;
  summary: string;
  problemStatement: string;
  methodology: string;
  findings: string[];
  solution: string;
  deliverables: string[];
  tools: string[];
  metrics: ImpactMetric[];
  externalUrl?: string;
  createdAt: string;
}

export type SkillGroup = 'Data & Querying' | 'BI & Visualization' | 'Business Strategy & Process';

export type SkillLevel = 'Core' | 'Proficient' | 'Advanced' | 'Expert';

export interface SkillItem {
  id: string;
  name: string;
  group: SkillGroup;
  level: SkillLevel;
  proficiency: number; // 0-100
  note: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface ProfileData {
  name: string;
  role: string;
  location: string;
  headline: string;
  subheadline: string;
  bio: string;
  approach: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  youtubeChannelUrl: string;
  resumeUrl: string;
  customStatValue: string;
  customStatLabel: string;
  certifications: CertificationItem[];
}

export interface PortfolioState {
  profile: ProfileData;
  items: PortfolioItem[];
  skills: SkillItem[];
  version: number;
}
