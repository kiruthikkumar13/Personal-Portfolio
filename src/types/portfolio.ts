export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  codolio: string;
  codechef: string;
}

export interface ProfileData {
  brandCode: string;
  fullName: string;
  subtitle: string;
  tagline: string;
  overviewLead: string;
  introParagraphs: string[];
  location: string;
  academicLevel: string;
  internshipAvailable: boolean;
  internshipLabel: string;
  internshipDescription: string;
  aboutTimeline: Array<{
    phase: string;
    title: string;
    detail: string;
  }>;
  interests: string[];
  education: EducationData;
  socials: SocialLinks;
}

export interface EducationData {
  degree: string;
  institution: string;
  shortInstitution: string;
  location: string;
  academicLevel: string;
  academicYear: string;
  graduationYear: string;
  coursework: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  category: 'Ambassador' | 'Program' | 'Community';
  status: string;
  dateRange: string;
  description: string;
  location?: string;
  featuredOnOverview?: boolean;
  recent?: boolean;
  logoMediaKey?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  role?: string;
  team?: string;
  projectRef?: string;
  context: string;
  timelineLabel: string;
  category: 'Hackathon' | 'Leadership' | 'Competition' | 'Competitive Programming';
  description: string;
  highlights?: string[];
}

export interface ProjectModule {
  name: string;
  summary: string;
  stage: 'In Progress' | 'Planned';
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  filterGroup: 'AI/ML' | 'Voice AI' | 'AgriTech' | 'Software';
  tagline: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solution: string;
  architectureSummary: string;
  contribution: string;
  developmentStatus: string;
  techStack: string[];
  implementedFeatures: string[];
  plannedFeatures: string[];
  modules?: ProjectModule[];
  githubUrl?: string;
  liveDemoUrl?: string;
  competitionNote?: string;
  relatedAchievement?: string;
  coverImage?: string;
  coverMediaKey?: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  skills: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verificationUrl: string;
  mediaKey?: string;
}

export interface CompetitiveProgrammingData {
  platform: string;
  problemsSolvedLabel: string;
  problemsSolvedNote: string;
  latestContest: string;
  contestRank: string;
  contestParticipants: string;
  contestNote: string;
  languages: string[];
  focusAreas: string[];
  milestones: Array<{
    id: string;
    title: string;
    detail: string;
    label: string;
  }>;
}

export interface CareerInterestsData {
  heading: string;
  intro: string;
  domains: Array<{
    title: string;
    description: string;
  }>;
  aspirationStatement: string;
  targetEnvironments: string[];
}
