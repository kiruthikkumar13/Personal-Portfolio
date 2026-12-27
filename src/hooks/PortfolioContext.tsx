import { ReactNode, createContext, useCallback, useContext, useEffect, useState } from 'react';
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
import { StoredMediaRecord, getAllMedia, saveMediaFile, deleteMedia } from '../utils/mediaStore';

interface StoredOverrides {
  codechefUrl?: string;
  experienceDates?: Record<string, string>;
  addedProjects?: ProjectItem[];
  addedAchievements?: AchievementItem[];
  certMeta?: Record<string, { issueDate: string; credentialId: string; verificationUrl: string }>;
}

const OVERRIDES_KEY = 'sk_portfolio_local_overrides_v2';

function loadOverrides(): StoredOverrides {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(OVERRIDES_KEY);
    return raw ? (JSON.parse(raw) as StoredOverrides) : {};
  } catch {
    return {};
  }
}

interface PortfolioContextValue {
  profile: ProfileData;
  experiences: ExperienceItem[];
  achievements: AchievementItem[];
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
  certifications: CertificationItem[];
  competitive: CompetitiveProgrammingData;
  career: CareerInterestsData;
  mediaMap: Record<string, StoredMediaRecord>;
  uploadMedia: (key: string, file: File) => Promise<void>;
  removeMedia: (key: string) => Promise<void>;
  updateCodechefUrl: (url: string) => void;
  updateExperienceDate: (id: string, dateRange: string) => void;
  addProject: (project: ProjectItem) => void;
  addAchievement: (achievement: AchievementItem) => void;
  updateCertMeta: (
    id: string,
    meta: { issueDate: string; credentialId: string; verificationUrl: string }
  ) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<StoredOverrides>(loadOverrides);
  const [mediaMap, setMediaMap] = useState<Record<string, StoredMediaRecord>>({});

  useEffect(() => {
    let active = true;
    getAllMedia()
      .then((map) => {
        if (active) setMediaMap(map);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const persistOverrides = useCallback((updater: (prev: StoredOverrides) => StoredOverrides) => {
    setOverrides((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(OVERRIDES_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  }, []);

  const uploadMedia = useCallback(async (key: string, file: File) => {
    const rec = await saveMediaFile(key, file);
    setMediaMap((prev) => ({ ...prev, [key]: rec }));
  }, []);

  const removeMedia = useCallback(async (key: string) => {
    await deleteMedia(key);
    setMediaMap((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const updateCodechefUrl = useCallback(
    (url: string) => {
      persistOverrides((prev) => ({ ...prev, codechefUrl: url.trim() }));
    },
    [persistOverrides]
  );

  const updateExperienceDate = useCallback(
    (id: string, dateRange: string) => {
      persistOverrides((prev) => ({
        ...prev,
        experienceDates: { ...(prev.experienceDates || {}), [id]: dateRange }
      }));
    },
    [persistOverrides]
  );

  const addProject = useCallback(
    (project: ProjectItem) => {
      persistOverrides((prev) => ({
        ...prev,
        addedProjects: [...(prev.addedProjects || []), project]
      }));
    },
    [persistOverrides]
  );

  const addAchievement = useCallback(
    (achievement: AchievementItem) => {
      persistOverrides((prev) => ({
        ...prev,
        addedAchievements: [achievement, ...(prev.addedAchievements || [])]
      }));
    },
    [persistOverrides]
  );

  const updateCertMeta = useCallback(
    (
      id: string,
      meta: { issueDate: string; credentialId: string; verificationUrl: string }
    ) => {
      persistOverrides((prev) => ({
        ...prev,
        certMeta: { ...(prev.certMeta || {}), [id]: meta }
      }));
    },
    [persistOverrides]
  );

  const profile: ProfileData = {
    ...PROFILE_DATA,
    socials: {
      ...PROFILE_DATA.socials,
      codechef: overrides.codechefUrl ?? PROFILE_DATA.socials.codechef
    }
  };

  const experiences: ExperienceItem[] = EXPERIENCE_DATA.map((exp) => ({
    ...exp,
    dateRange: overrides.experienceDates?.[exp.id] ?? exp.dateRange
  }));

  const achievements: AchievementItem[] = [
    ...(overrides.addedAchievements || []),
    ...ACHIEVEMENTS_DATA
  ];

  const projects: ProjectItem[] = [
    ...PROJECTS_DATA,
    ...(overrides.addedProjects || [])
  ];

  const certifications: CertificationItem[] = CERTIFICATIONS_DATA.map((cert) => ({
    ...cert,
    ...(overrides.certMeta?.[cert.id] || {})
  }));

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        experiences,
        achievements,
        projects,
        skillGroups: SKILLS_DATA,
        certifications,
        competitive: COMPETITIVE_PROGRAMMING_DATA,
        career: CAREER_INTERESTS_DATA,
        mediaMap,
        uploadMedia,
        removeMedia,
        updateCodechefUrl,
        updateExperienceDate,
        addProject,
        addAchievement,
        updateCertMeta
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolioData() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolioData must be used inside PortfolioProvider');
  return ctx;
}
