import { SkillGroup } from '../types/portfolio';

export const SKILLS_DATA: SkillGroup[] = [
  {
    id: 'skill-programming',
    category: 'Programming',
    description: 'Core languages used for software engineering and algorithmic problem solving.',
    skills: ['C++', 'Python', 'JavaScript']
  },
  {
    id: 'skill-ai-ml',
    category: 'AI & Machine Learning',
    description: 'Core concepts and frameworks applied across coursework and AI projects.',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Generative AI',
      'Large Language Models',
      'PyTorch'
    ]
  },
  {
    id: 'skill-development',
    category: 'Development',
    description: 'Backend APIs, relational databases and web frontend fundamentals.',
    skills: ['FastAPI', 'REST APIs', 'SQLite', 'SQLAlchemy', 'HTML', 'CSS', 'JavaScript']
  },
  {
    id: 'skill-cs',
    category: 'Computer Science',
    description: 'Foundational problem-solving disciplines reinforced through competitive programming.',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Competitive Programming',
      'Problem Solving'
    ]
  },
  {
    id: 'skill-tools',
    category: 'Tools',
    description: 'Version control and everyday software development workflow.',
    skills: ['Git', 'GitHub', 'VS Code']
  }
];
