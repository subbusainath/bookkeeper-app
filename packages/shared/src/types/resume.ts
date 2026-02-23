export type ResumeSection =
  | 'personal'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'custom';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
  github?: string;
  summary: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  bullets: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  honors?: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  url?: string;
  technologies: string[];
  bullets: string[];
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface CustomSection {
  id: string;
  title: string;
  entries: Array<{
    id: string;
    title: string;
    subtitle?: string;
    date?: string;
    bullets: string[];
  }>;
}

export interface ResumeData {
  personal: PersonalInfo;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: SkillGroup[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  customSections: CustomSection[];
  sectionOrder: ResumeSection[];
}

export interface ResumeSettings {
  fontFamily: string;
  fontSize: 'sm' | 'md' | 'lg';
  colorScheme: string;
  pageSize: 'A4' | 'LETTER';
  spacing: 'compact' | 'normal' | 'relaxed';
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  templateId: string;
  data: ResumeData;
  settings: ResumeSettings;
  isPublic: boolean;
  publicSlug?: string;
  updatedAt: string;
  createdAt: string;
}
