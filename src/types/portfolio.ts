export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  problemStatement: string;
  role: string;
  githubUrl?: string;
  liveUrl?: string;
  timeline?: string;
  tools: string[];
  skills: string[];
  techStack?: string[];
  metricsOrFacts: string[];
  disclaimer?: string;
  previewType: 'agri' | 'kanban' | 'attendance';
  image?: string;
  scannerImage?: string;
  primaryColor: string;
  accentColor: string;
  overview: string;
  problem: string;
  productContext: string;
  targetUsers?: {
    persona: string;
    role: string;
    coreNeed: string;
    quote: string;
  }[];
  userFlowSteps?: { step: string; title: string; desc: string; detail: string }[];
  infoArchitecture?: string[];
  wireframesNotes?: string;
  iterationsNotes?: string;
  visualSystemNotes?: string;
  screens: {
    title: string;
    decision: string;
    outcome: string;
    caption: string;
    type?: string;
  }[];
  edgeCases?: string[];
  engineeringHandoff?: string;
  reflection: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  designRelevance: string;
  skills: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; tag?: string; note?: string }[];
}
