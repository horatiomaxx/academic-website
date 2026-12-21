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
  url?: string;
}

export interface ResearchTheme {
  id: string;
  category: 'Quantum Optics' | 'Nonlinear Optics' | 'Quantum Algorithm' | 'Others';
  title: string;
  summary: string;
  relatedPubIds: string[];
}

export interface UpdateItem {
  id: string;
  date: string;
  badge: string;
  text: string;
  linkLabel?: string;
  linkUrl?: string;
}

export type ConferencePresentationType = 'Talk' | 'Poster';

export interface ConferenceItem {
  id: string;
  conference: string;
  location: string;
  date: string;
  presentationType: ConferencePresentationType;
  title: string;
  description?: string;
  photoUrl?: string;
  photoAlt?: string;
  photoCaption?: string;
  url?: string;
}

export interface TeachingRole {
  id: string;
  role: string;
  institution: string;
  period: string;
  category: 'University' | 'Tutoring';
  summary: string;
}

export interface TeachingCredential {
  title: string;
  issuer: string;
  year: string;
  detail: string;
}

export interface TeachingSubjectGroup {
  level: string;
  topics: string[];
}

export interface TeachingProfile {
  overview: string;
  credential: TeachingCredential;
  roles: TeachingRole[];
  subjects: TeachingSubjectGroup[];
  superprofUrl?: string;
  inquiryNote: string;
  inquiryCtaLabel: string;
}
