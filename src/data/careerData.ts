import { CareerInterestsData, CompetitiveProgrammingData } from '../types/portfolio';

export const COMPETITIVE_PROGRAMMING_DATA: CompetitiveProgrammingData = {
  platform: 'CodeChef',
  problemsSolvedLabel: '300+',
  problemsSolvedNote: 'Problems solved (latest reported milestone)',
  latestContest: 'CodeChef Starter 269',
  contestRank: 'Rank 85',
  contestParticipants: '15,483',
  contestNote: 'Previously reported contest result',
  languages: ['C++', 'Python'],
  focusAreas: [
    'Data Structures & Algorithms',
    'Algorithmic Problem Solving',
    'Mathematical Reasoning',
    'Time & Space Complexity'
  ],
  milestones: [
    {
      id: 'cp-milestone-1',
      title: '300+ Problems Solved on CodeChef',
      detail: 'Latest reported milestone built through disciplined daily practice and rated contests.',
      label: 'Milestone'
    },
    {
      id: 'cp-milestone-2',
      title: 'CodeChef Starter 269 — Rank 85 among 15,483 participants',
      detail: 'Previously reported contest finish reflecting structured problem solving under contest time constraints.',
      label: 'Contest Result'
    }
  ]
};

export const CAREER_INTERESTS_DATA: CareerInterestsData = {
  heading: "Where I'm Heading",
  intro:
    'I am working to build durable engineering and mathematical depth across artificial intelligence, quantitative finance and high-performance software systems.',
  domains: [
    {
      title: 'AI/ML Engineering',
      description: 'Building practical machine learning systems, deep learning workflows and generative AI applications.'
    },
    {
      title: 'Quantitative Development',
      description: 'Combining C++, algorithms and numerical rigor to engineer reliable analytical and low-latency software.'
    },
    {
      title: 'Quantitative Research',
      description: 'Exploring probability, statistics and structured empirical reasoning on complex datasets.'
    },
    {
      title: 'Software Engineering',
      description: 'Writing clean, well-architected backend services, REST APIs and modern web applications.'
    },
    {
      title: 'Algorithmic Trading',
      description: 'Studying systematic decision-making, market mechanics and algorithmic execution fundamentals.'
    },
    {
      title: 'High-Performance Computing',
      description: 'Focusing on performance-oriented C++, memory efficiency and computational complexity.'
    }
  ],
  aspirationStatement:
    'The organizations listed below represent future career aspirations—companies I admire and aspire to learn from or potentially contribute to—not existing or past employment relationships.',
  targetEnvironments: [
    'Google',
    'Microsoft',
    'NVIDIA',
    'Jane Street',
    'Hudson River Trading',
    'IMC Trading',
    'Optiver'
  ]
};
