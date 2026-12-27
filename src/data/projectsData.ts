import { ProjectItem } from '../types/portfolio';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-agrishield',
    slug: 'agrishield-ai',
    title: 'AgriShield AI',
    category: 'AI/ML · AgriTech · Full-Stack Development',
    filterGroup: 'AI/ML',
    tagline: 'From Soil to Sale, with the Farmer at the Center.',
    shortDescription:
      'AI-powered agricultural intelligence ecosystem designed with a Tamil Nadu-first approach for crop planning, insights, disease screening and market intelligence.',
    overview:
      'AgriShield AI is an AI-powered agricultural intelligence ecosystem designed with a Tamil Nadu-first approach to support farmers through intelligent crop planning, agricultural insights, disease screening and market intelligence.',
    problemStatement:
      'Farmers frequently rely on fragmented information across crop selection, plot planning, soil care, disease identification and pricing trends, often without regional-language support.',
    solution:
      'A unified modular architecture organizing farm intelligence into six focused workflows — Plan, Protect, Manage, Optimize, Market Intelligence and Voice Assistant — centered on Tamil Nadu agricultural contexts.',
    architectureSummary:
      'Layered Python web architecture using FastAPI for REST endpoints, Pydantic for strict schema validation, SQLAlchemy with SQLite for local relational persistence, PyTorch for planned ML components, and a lightweight HTML/CSS/JavaScript frontend.',
    contribution:
      'Designed the modular ecosystem architecture, implemented initial backend API routes, database schema models, crop-ranking/planning components and core frontend interface elements.',
    developmentStatus: 'Active Development · Partial Implementation',
    techStack: [
      'Python',
      'FastAPI',
      'SQLite',
      'SQLAlchemy',
      'Pydantic',
      'PyTorch',
      'HTML',
      'CSS',
      'JavaScript'
    ],
    implementedFeatures: [
      'Backend API endpoints built with FastAPI and Pydantic validation',
      'SQLite database persistence layer modeled with SQLAlchemy',
      'Core crop-ranking and planning workflow components',
      'Initial frontend interface views across core agricultural flows'
    ],
    plannedFeatures: [
      'End-to-end deployment across all six modules',
      'Confidence-gated crop disease screening and advisory workflows',
      'Expanded soil, irrigation and nutrient optimization recommendations',
      'Year-wise market price trend visualization with verified feeds',
      'Full Tamil, Tanglish and English voice assistant integration'
    ],
    modules: [
      {
        name: 'PLAN',
        summary: 'AI-assisted crop recommendations, crop planning and visual intercrop/plot layouts.',
        stage: 'In Progress'
      },
      {
        name: 'PROTECT',
        summary: 'Confidence-gated crop disease screening and agricultural advisory concepts.',
        stage: 'Planned'
      },
      {
        name: 'MANAGE',
        summary: 'Farm profiles, activity tracking and agricultural management.',
        stage: 'In Progress'
      },
      {
        name: 'OPTIMIZE',
        summary: 'Soil-aware agricultural recommendations, irrigation and nutrient planning.',
        stage: 'Planned'
      },
      {
        name: 'MARKET INTELLIGENCE',
        summary: 'Market information and year-wise price trend visualization.',
        stage: 'Planned'
      },
      {
        name: 'VOICE ASSISTANT',
        summary: 'Tamil, Tanglish and English interaction concepts.',
        stage: 'Planned'
      }
    ],
    githubUrl: 'https://github.com/kiruthikkumar13/AgriShield-AI-8.7',
    relatedAchievement: 'Evolved from the GreenShield AI foundation built for Viksitthon Tech4Bharat.',
    coverImage: '/src/assets/images/project_agrishield_1798352913771.jpg',
    coverMediaKey: 'proj-cover-agrishield',
    featured: true
  },
  {
    id: 'proj-orukural',
    slug: 'oru-kural',
    title: 'ORU KURAL',
    category: 'Voice AI · Accessibility · AI Application',
    filterGroup: 'Voice AI',
    tagline: 'Technology that listens, understands and empowers.',
    shortDescription:
      'Voice-first accessibility application concept designed to make digital interaction easier, especially for elderly users in Tamil and Tanglish.',
    overview:
      'ORU KURAL is a voice-first accessibility application concept designed to make digital interaction easier, especially for elderly users.',
    problemStatement:
      'Text-heavy mobile interfaces and English-first digital services create usability friction for elderly users and regional-language speakers seeking straightforward everyday assistance.',
    solution:
      'A calm, voice-first interaction model centered around Tamil and Tanglish conversational flows, accessibility-first typography and clear reminder concepts.',
    architectureSummary:
      'Deployed web prototype hosted on Render, structured to support conversational assistance workflows with planned extensions for reminders, alerts and visual photo-reading.',
    contribution:
      'Defined the voice-first concept, accessible interaction flows, Tamil/Tanglish usability direction, deployed prototype and Round 2 challenge submission.',
    developmentStatus: 'Prototype Deployed · Expanding Planned Features',
    techStack: [
      'Voice Interaction',
      'Conversational UX',
      'Accessibility Design',
      'Tamil & Tanglish UX',
      'Web Application'
    ],
    implementedFeatures: [
      'Live web prototype deployed on Render',
      'Voice-first accessible interaction concept',
      'Tamil and Tanglish conversational UX foundation',
      'Round 2 submission for Scaler × Wispr India Runs on Voice Challenge'
    ],
    plannedFeatures: [
      'Photo-reading capabilities for labels and documents',
      'Expanded reminder and alert workflows',
      'Deeper multi-turn regional-language conversational assistance'
    ],
    githubUrl: 'https://github.com/kiruthikkumar13/ORU-KURAL-APP',
    liveDemoUrl: 'https://oru-kural-app-2.onrender.com',
    competitionNote: 'Scaler × Wispr India Runs on Voice Challenge – Round 2',
    coverImage: '/src/assets/images/project_orukural_1798352917538.jpg',
    coverMediaKey: 'proj-cover-orukural',
    featured: true
  },
  {
    id: 'proj-greenshield',
    slug: 'greenshield-ai',
    title: 'GreenShield AI',
    category: 'AgriTech · Artificial Intelligence',
    filterGroup: 'AgriTech',
    tagline: 'Foundational AgriTech concept that evolved into AgriShield AI.',
    shortDescription:
      'Earlier agricultural technology project foundation by team GREEN CODERS that evolved into the broader AgriShield AI ecosystem.',
    overview:
      'GreenShield AI is the earlier agricultural technology project foundation developed by team GREEN CODERS that evolved into the AgriShield AI concept.',
    problemStatement:
      'Explored how accessible AI-assisted agricultural intelligence could support earlier crop planning and risk awareness for farmers.',
    solution:
      'Structured an initial agricultural intelligence concept connecting farmer workflows with AI-assisted planning and advisory ideas.',
    architectureSummary:
      'Conceptual architecture and prototype foundation whose active software implementation transitioned directly into the AgriShield AI repository.',
    contribution:
      'Served as Team Leader for GREEN CODERS during Viksitthon Tech4Bharat, coordinating the product vision and project framing.',
    developmentStatus: 'Foundational Project · Evolved into AgriShield AI',
    techStack: ['Artificial Intelligence', 'Python', 'AgriTech Architecture', 'System Design'],
    implementedFeatures: [
      'Problem framing and core agricultural intelligence blueprint',
      'Earned 4th Place / Honorable Mention at Viksitthon Tech4Bharat (team GREEN CODERS)'
    ],
    plannedFeatures: [
      'All continuing engineering development now takes place inside AgriShield AI'
    ],
    relatedAchievement: 'Viksitthon Tech4Bharat — 4th Place / Honorable Mention (Team Leader, GREEN CODERS)',
    githubUrl: 'https://github.com/kiruthikkumar13/AgriShield-AI-8.7',
    coverImage: '/src/assets/images/project_greenshield_1798352915816.jpg',
    coverMediaKey: 'proj-cover-greenshield',
    featured: true
  }
];
