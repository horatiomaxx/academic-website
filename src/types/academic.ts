export type PublicationType = 'Journal' | 'Preprint' | 'Thesis' | 'Modelling';

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year?: number;
  volume?: string;
  number?: string;
  pages?: string;
  publisher?: string;
  arxivId?: string;
  url?: string;
  type: PublicationType;
  featured?: boolean;
  firstAuthor?: boolean;
  topics: string[];
  summary: string;
  bibtex: string;
}

export interface ResearchTheme {
  id: string;
  category: 'Quantum Optics' | 'Nonlinear Photonics' | 'Quantum Computing' | 'Theory & Modelling';
  eyebrow: string;
  title: string;
  summary: string;
  details: string;
  keyMetrics: string[];
  relatedPubIds: string[];
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  institution: string;
  location: string;
  description: string[];
  highlights?: string[];
}

export interface UpdateItem {
  id: string;
  date: string;
  year: string;
  badge: string;
  text: string;
  linkLabel?: string;
  linkUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}
