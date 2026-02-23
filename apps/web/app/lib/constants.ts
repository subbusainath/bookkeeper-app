import type { ResumeData, ResumeSettings } from '@resume-builder/shared';

export const DEFAULT_RESUME_DATA: ResumeData = {
  personal: { fullName: '', jobTitle: '', email: '', phone: '', location: '', website: '', linkedin: '', github: '', summary: '' },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  customSections: [],
  sectionOrder: ['personal', 'experience', 'education', 'skills', 'projects', 'certifications'],
};

export const DEFAULT_RESUME_SETTINGS: ResumeSettings = {
  fontFamily: 'Plus Jakarta Sans',
  fontSize: 'md',
  colorScheme: 'teal',
  pageSize: 'LETTER',
  spacing: 'normal',
};

export const TEMPLATE_CATEGORIES = [
  { id: 'all', label: 'All Templates' },
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'executive', label: 'Executive' },
  { id: 'technical', label: 'Technical' },
  { id: 'creative', label: 'Creative' },
  { id: 'academic', label: 'Academic' },
] as const;

export const COLOR_SCHEMES = [
  { id: 'teal', name: 'Teal', primary: '#14b8a6', secondary: '#134e4a' },
  { id: 'navy', name: 'Navy', primary: '#1e40af', secondary: '#1e3a8a' },
  { id: 'slate', name: 'Slate', primary: '#475569', secondary: '#1e293b' },
  { id: 'emerald', name: 'Emerald', primary: '#10b981', secondary: '#064e3b' },
  { id: 'violet', name: 'Violet', primary: '#7c3aed', secondary: '#4c1d95' },
  { id: 'rose', name: 'Rose', primary: '#e11d48', secondary: '#881337' },
] as const;

export const FONT_OPTIONS = [
  { id: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans' },
  { id: 'Inter', label: 'Inter' },
  { id: 'Lato', label: 'Lato' },
  { id: 'Merriweather', label: 'Merriweather' },
  { id: 'Roboto', label: 'Roboto' },
] as const;

export const MAX_FREE_RESUMES = 3;
export const AUTOSAVE_DELAY_MS = 2000;
export const WORKER_URL = import.meta.env.VITE_WORKER_URL as string ?? '';
