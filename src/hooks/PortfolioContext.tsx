import { ReactNode, createContext, useContext } from 'react';
import { ACHIEVEMENTS_DATA } from '../data/achievementsData';
import { CAREER_INTERESTS_DATA, COMPETITIVE_PROGRAMMING_DATA } from '../data/careerData';
import { CERTIFICATIONS_DATA } from '../data/certificationsData';
import { EXPERIENCE_DATA } from '../data/experienceData';
import { PROFILE_DATA } from '../data/profileData';
import { PROJECTS_DATA } from '../data/projectsData';
import { SKILLS_DATA } from '../data/skillsData';
import {
  AchievementItem,
  CareerInterestsData,
  CertificationItem,
  CompetitiveProgrammingData,
  ExperienceItem,
  ProfileData,
  ProjectItem,
  SkillGroup
} from '../types/portfolio';

interface PortfolioContextValue {
  profile: ProfileData;
  experiences: ExperienceItem[];
  achievements: AchievementItem[];
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
  certifications: CertificationItem[];
  competitive: CompetitiveProgrammingData;
  career: CareerInterestsData;
}

const PORTFOLIO_VALUE: PortfolioContextValue = {
  profile: PROFILE_DATA,
  experiences: EXPERIENCE_DATA,
  achievements: ACHIEVEMENTS_DATA,
  projects: PROJECTS_DATA,
  skillGroups: SKILLS_DATA,
  certifications: CERTIFICATIONS_DATA,
  competitive: COMPETITIVE_PROGRAMMING_DATA,
  career: CAREER_INTERESTS_DATA
};

const PortfolioContext = createContext<PortfolioContextValue>(PORTFOLIO_VALUE);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  return (
    <PortfolioContext.Provider value={PORTFOLIO_VALUE}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolioData() {
  return useContext(PortfolioContext);
}
