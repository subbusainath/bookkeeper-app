import { z } from 'zod';

export const personalInfoSchema = z.object({
  fullName: z.string().min(1, 'Full name is required').max(100),
  jobTitle: z.string().max(100).default(''),
  email: z.string().email('Invalid email address'),
  phone: z.string().max(30).default(''),
  location: z.string().max(100).default(''),
  website: z.string().url().optional().or(z.literal('')),
  linkedin: z.string().url().optional().or(z.literal('')),
  github: z.string().url().optional().or(z.literal('')),
  summary: z.string().max(1000).default(''),
});

export const experienceEntrySchema = z.object({
  id: z.string(),
  company: z.string().min(1).max(100),
  position: z.string().min(1).max(100),
  location: z.string().max(100).default(''),
  startDate: z.string(),
  endDate: z.string().default(''),
  isCurrent: z.boolean().default(false),
  bullets: z.array(z.string().max(500)).default([]),
});

export const educationEntrySchema = z.object({
  id: z.string(),
  institution: z.string().min(1).max(200),
  degree: z.string().min(1).max(100),
  field: z.string().max(100).default(''),
  location: z.string().max(100).default(''),
  startDate: z.string(),
  endDate: z.string().default(''),
  gpa: z.string().max(10).optional(),
  honors: z.string().max(200).optional(),
});

export const skillGroupSchema = z.object({
  id: z.string(),
  category: z.string().min(1).max(100),
  items: z.array(z.string().max(100)),
});

export const projectEntrySchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(100),
  description: z.string().max(500).default(''),
  url: z.string().url().optional().or(z.literal('')),
  technologies: z.array(z.string().max(50)).default([]),
  bullets: z.array(z.string().max(500)).default([]),
});

export const certificationEntrySchema = z.object({
  id: z.string(),
  name: z.string().min(1).max(200),
  issuer: z.string().min(1).max(200),
  date: z.string(),
  url: z.string().url().optional().or(z.literal('')),
});

export const customSectionSchema = z.object({
  id: z.string(),
  title: z.string().min(1).max(100),
  entries: z.array(z.object({
    id: z.string(),
    title: z.string().min(1).max(200),
    subtitle: z.string().max(200).optional(),
    date: z.string().optional(),
    bullets: z.array(z.string().max(500)).default([]),
  })),
});

export const resumeDataSchema = z.object({
  personal: personalInfoSchema,
  experience: z.array(experienceEntrySchema).default([]),
  education: z.array(educationEntrySchema).default([]),
  skills: z.array(skillGroupSchema).default([]),
  projects: z.array(projectEntrySchema).default([]),
  certifications: z.array(certificationEntrySchema).default([]),
  customSections: z.array(customSectionSchema).default([]),
  sectionOrder: z.array(z.enum([
    'personal', 'experience', 'education', 'skills',
    'projects', 'certifications', 'custom',
  ])).default(['personal', 'experience', 'education', 'skills', 'projects', 'certifications']),
});

export const resumeSettingsSchema = z.object({
  fontFamily: z.string().default('Plus Jakarta Sans'),
  fontSize: z.enum(['sm', 'md', 'lg']).default('md'),
  colorScheme: z.string().default('teal'),
  pageSize: z.enum(['A4', 'LETTER']).default('LETTER'),
  spacing: z.enum(['compact', 'normal', 'relaxed']).default('normal'),
});

export const createResumeSchema = z.object({
  title: z.string().min(1).max(200),
  templateId: z.string(),
  data: resumeDataSchema,
  settings: resumeSettingsSchema,
});

export const updateResumeSchema = createResumeSchema.partial().extend({
  isPublic: z.boolean().optional(),
});
